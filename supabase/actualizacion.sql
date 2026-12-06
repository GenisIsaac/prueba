begin;
alter table public.device_tokens add column if not exists user_id uuid references public.profiles(id) on delete cascade;
create or replace function public.rpc_register_device(p_token text) returns void language plpgsql security definer set search_path=public as $$
begin
 if auth.uid() is null or not exists(select 1 from public.profiles where id=auth.uid()) or length(p_token) not between 20 and 4096 then raise exception 'Registro de dispositivo inválido'; end if;
 insert into public.device_tokens(device_id,token,user_id) values (md5(p_token),p_token,auth.uid()) on conflict(token) do update set user_id=excluded.user_id,updated_at=now();
end $$;
revoke all on function public.rpc_register_device(text) from public,anon;
grant execute on function public.rpc_register_device(text) to authenticated;
revoke execute on function public.fn_notify_user(uuid,public.notif_kind,text,text,text,text,uuid,uuid,uuid,text,jsonb) from public,anon,authenticated;
revoke execute on function public.fn_broadcast(public.notif_kind,text,text,text,text,text,text,uuid,text,jsonb) from public,anon,authenticated;
create table if not exists public.push_delivery(notification_id uuid references public.notifications(id) on delete cascade, device_id text references public.device_tokens(device_id) on delete cascade, primary key(notification_id,device_id));
alter table public.push_delivery enable row level security;
revoke all on public.push_delivery from anon,authenticated;
commit;
