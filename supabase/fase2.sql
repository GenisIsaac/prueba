begin;
create or replace function public.rpc_join_group_cash(p_group uuid, p_qty integer) returns uuid language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); g public.group_buys%rowtype; v_plot uuid; v_order uuid;
begin
  if v_uid is null or not exists(select 1 from public.profiles where id=v_uid) then raise exception 'Debes iniciar sesión' using errcode = '28000'; end if;
  select * into g from public.group_buys where id = p_group for update;
  if not found or g.status <> 'abierto' or g.deadline < (now() at time zone 'America/Lima')::date then raise exception 'La compra en grupo ya no está abierta' using errcode = 'P0001'; end if;
  if exists (select 1 from public.orders where group_id = g.id and user_id = v_uid and status <> 'cancelado') then raise exception 'Ya te uniste a esta compra' using errcode = 'P0001'; end if;
  if p_qty is null or p_qty < 1 or p_qty > g.goal_sacks - g.joined_sacks then raise exception 'Esa cantidad de sacos no está disponible' using errcode = 'P0001'; end if;
  select id into v_plot from public.plots where user_id = v_uid order by created_at limit 1;
  insert into public.orders (user_id, plot_id, group_id, product_id, product_name, qty, unit_price, delivery_point, payment_method) values (v_uid, v_plot, g.id, g.product_id, g.product_name, p_qty, g.unit_price, g.pickup_point, 'pago_al_recoger') returning id into v_order;
  return v_order;
end $$;
create or replace function public.fn_order_track() returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_label text; v_title text; v_body text; v_unit text := case when new.qty = 1 then 'saco' else 'sacos' end;
  v_organizer text; v_template text; v_data jsonb;
begin
  if tg_op = 'UPDATE' and new.status = old.status then return null; end if;

  if new.group_id is not null then select organizer_name into v_organizer from public.group_buys where id = new.group_id; end if;

  v_label := case new.status when 'paid' then case when new.payment_method='pago_al_recoger' then 'Reserva registrada; pago pendiente' else 'Pago confirmado' end when 'group' then 'Grupo completo' when 'prep' then 'Pedido en preparación' when 'ship' then 'En camino' when 'ready' then 'Listo para recoger' when 'done' then 'Entregado' else 'Compra cancelada' end;
  v_title := case new.status when 'paid' then case when new.payment_method='pago_al_recoger' then 'Reserva registrada; pago pendiente' else 'Pago confirmado' end when 'group' then '¡El grupo llegó a la meta!' when 'prep' then 'Estamos preparando tu pedido' when 'ship' then 'Tu pedido va en camino' when 'ready' then 'Ya puedes recoger tu pedido' when 'done' then 'Pedido entregado' else 'Compra cancelada' end;
  v_body := case new.status when 'group' then 'Ya se juntaron todos los sacos del grupo. Haremos el pedido al proveedor.' else 'Actualización de tu pedido ' || new.code end;

  -- INYECCIÓN DE PLANTILLA DE WHATSAPP
  if new.status = 'group' then
    v_template := 'compra_grupal_completada';
    v_data := jsonb_build_object(
      'organizador', coalesce(v_organizer, 'El organizador'),
      'producto', new.product_name,
      'cantidad', new.qty::text,
      'monto', 'S/ ' || to_char(new.total, 'FM999990.00'),
      'lugar', coalesce(new.delivery_point, 'el punto acordado')
    );
  end if;

  insert into public.order_events (order_id, status, label) values (new.id, new.status, v_label);
  perform public.fn_notify_user(new.user_id, 'order', v_title, v_body, 'order', new.code, new.id, null, null, v_template, v_data);
  return null;
end $$;
create or replace function public.fn_group_status_cascade() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'completo' and old.status = 'abierto' then update public.orders set status = 'group' where group_id = new.id and status = 'paid';
  elsif new.status = 'cancelado' then update public.orders set status = 'cancelado', cancel_reason = coalesce(new.cancel_reason, 'La compra en grupo fue cancelada'), refunded_amount = case when payment_method='pago_al_recoger' then 0 else total end where group_id = new.id and status not in ('cancelado', 'done'); end if;
  return null;
end $$;
create or replace function public.fn_booking_notify() returns trigger language plpgsql security definer set search_path = public as $$
declare t public.transports%rowtype; v_unit text := case when new.sacks = 1 then 'saco' else 'sacos' end; v_driver text;
begin
  select * into t from public.transports where id = new.transport_id;
  select display_name into v_driver from public.drivers where id = t.driver_id;

  if tg_op = 'INSERT' then
    if new.user_id is not null and not new.is_owner_load then
      perform public.fn_notify_user(new.user_id, 'transport', 'Espacio reservado', format('%s %s · %s → %s', new.sacks, v_unit, t.origin, t.destination), 'transport', t.code, null, t.id);
    end if;
    if t.owner_user_id is not null and t.owner_user_id is distinct from new.user_id then
      perform public.fn_notify_user(t.owner_user_id, 'transport', 'Se unió un agricultor', format('%s llevará %s %s en tu transporte.', new.passenger_name, new.sacks, v_unit), 'transport', t.code, null, t.id);
    end if;

    -- INYECCIÓN DE PLANTILLA DE WHATSAPP AL LLENARSE EL CUPO

  elsif new.status = 'cancelado' and old.status = 'reservado' and t.status <> 'cancelado' and new.user_id is not null then
    perform public.fn_notify_user(new.user_id, 'transport', 'Reserva cancelada', format('%s → %s', t.origin, t.destination), 'transport', t.code, null, t.id);
  end if;
  return null;
end $$;
revoke execute on function public.rpc_join_group(uuid,integer) from public,anon,authenticated;
revoke all on function public.rpc_join_group_cash(uuid,integer) from public,anon;
grant execute on function public.rpc_join_group_cash(uuid,integer) to authenticated;
create or replace function public.rpc_add_plot(p jsonb) returns uuid language plpgsql security invoker set search_path=public as $$
declare v_id uuid;
begin
 if auth.uid() is null then raise exception 'Inicia sesión'; end if;
 insert into public.plots(user_id,province,district,sector,latitude,longitude,area_value,area_unit) values(auth.uid(),p->>'province',p->>'district',p->>'sector',(p->>'latitude')::numeric,(p->>'longitude')::numeric,(p->>'area_value')::numeric,(p->>'area_unit')::public.area_unit) returning id into v_id;
 insert into public.plot_crops(plot_id,crop_id,status,area_value,area_unit) values(v_id,p->>'crop_id','por_sembrar',(p->>'area_value')::numeric,(p->>'area_unit')::public.area_unit);
 return v_id;
end $$;
revoke all on function public.rpc_add_plot(jsonb) from public,anon;
grant execute on function public.rpc_add_plot(jsonb) to authenticated;
create or replace function public.fn_transport_full_v2() returns trigger language plpgsql security definer set search_path=public as $$
declare b record; driver_name text;
begin
 select display_name into driver_name from public.drivers where id=new.driver_id;
 for b in select distinct user_id from public.transport_bookings where transport_id=new.id and status='reservado' and user_id is not null loop
 perform public.fn_notify_user(b.user_id,'transport','Camión completo','Los cupos se han llenado.','transport',new.code,null,new.id,null,'transporte_completo',jsonb_build_object('destino',new.destination,'organizador',coalesce(driver_name,'El chofer'),'fecha_salida',to_char(new.departure_at at time zone 'America/Lima','DD/MM a las HH24:MI')));
 end loop;
 return null;
end $$;
drop trigger if exists trg_transport_full_v2 on public.transports;
create trigger trg_transport_full_v2 after update of status on public.transports for each row when (old.status='abierto' and new.status='completo') execute function public.fn_transport_full_v2();
create or replace function public.rpc_create_group_buy(p jsonb) returns uuid language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_prof public.profiles%rowtype; v_plot public.plots%rowtype; v_prod text := nullif(p->>'product_id', ''); v_name text; v_price numeric := (p->>'unit_price')::numeric; v_goal integer := (p->>'goal_sacks')::integer; v_mine integer := coalesce((p->>'my_sacks')::integer, 0); v_pick text := btrim(p->>'pickup_point'); v_id uuid;
begin
  if v_uid is null then raise exception 'Debes iniciar sesión' using errcode = '28000'; end if;
  select * into v_prof from public.profiles where id = v_uid; if not found then raise exception 'Primero completa tu registro' using errcode = 'P0001'; end if;
  select * into v_plot from public.plots where user_id = v_uid order by created_at limit 1;
  v_name := coalesce(nullif(btrim(p->>'product_name'), ''), (select name from public.products where id = v_prod));
  if v_goal is null or v_goal < 1 then raise exception 'Indica la meta de sacos' using errcode = '23514'; end if;
  if v_mine < 0 or v_mine > v_goal then raise exception 'Tu parte no puede superar la meta' using errcode = '23514'; end if;
  insert into public.group_buys (product_id, product_name, unit_price, goal_sacks, organizer_user_id, organizer_name, organizer_phone, sector, district, pickup_point, deadline) values (v_prod, v_name, v_price, v_goal, v_uid, v_prof.full_name, v_prof.phone, coalesce(v_plot.sector, 'Tu zona'), v_plot.district, v_pick, (p->>'deadline')::date) returning id into v_id;
  if v_mine > 0 then insert into public.orders (user_id, plot_id, group_id, product_id, product_name, qty, unit_price, delivery_point, payment_method) values (v_uid, v_plot.id, v_id, v_prod, v_name, v_mine, v_price, v_pick, 'pago_al_recoger'); end if;
  return v_id;
end $$;
commit;
