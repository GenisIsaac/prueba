import { createClient } from "npm:@supabase/supabase-js@2";
const sb=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const sa = JSON.parse(Deno.env.get("FCM_SERVICE_ACCOUNT") ?? "{}");
let cached: { token: string; exp: number } | null = null;

const b64url = (data: ArrayBuffer | string) => {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

async function accessToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (cached && cached.exp - 60 > now) return cached.token;

  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const pem = String(sa.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${header}.${claims}`));
  const assertion = `${header}.${claims}.${b64url(sig)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!res.ok) throw new Error(`oauth ${res.status}: ${await res.text()}`);
  const data = await res.json();
  cached = { token: data.access_token, exp: now + (data.expires_in ?? 3600) };
  return cached.token;
}

Deno.serve(async req=>{
 const secret=Deno.env.get("WORKER_SECRET"); if(!secret||req.headers.get("x-worker-secret")!==secret)return new Response("Unauthorized",{status:401});
 try {
 const {data: rows,error}=await sb.from("notifications").select("id,user_id,title,body").eq("direction","in").gte("created_at",new Date(Date.now()-86400000).toISOString()).order("created_at",{ascending:false}).limit(100);if(error)throw error;
 const bearer=await accessToken();let sent=0;
 for(const n of rows??[]){const {data:devices,error:de}=await sb.from("device_tokens").select("device_id,token").eq("user_id",n.user_id);if(de)throw de;for(const d of devices??[]){if(!d.token)continue;const {error:claim}=await sb.from("push_delivery").insert({notification_id:n.id,device_id:d.device_id});if(claim){if(claim.code==="23505")continue;throw claim;}try{const r=await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`,{method:"POST",headers:{Authorization:`Bearer ${bearer}`,"Content-Type":"application/json"},body:JSON.stringify({message:{token:d.token,notification:{title:n.title,body:n.body??""}}})});if(!r.ok)throw Error(`FCM ${r.status}`);sent++;}catch(e){await sb.from("push_delivery").delete().eq("notification_id",n.id).eq("device_id",d.device_id);console.error(String(e));}}}
 return Response.json({sent});
 }catch(e){console.error(String(e));return Response.json({error:"Worker failed"},{status:500});}
});
