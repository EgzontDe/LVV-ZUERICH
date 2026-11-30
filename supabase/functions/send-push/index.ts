// send-push: called by the database (trigger dispatch_push, via pg_net) for every new row in
// public.notifications: body { id }.
//  * sends a Web Push to every device of that member (table push_subscriptions); dead
//    subscriptions (404/410) are removed
//  * for the yearly fee reminder (kind 'kujtese_pagese') in January and February also an email,
//    so members who never open the app still get it (January: everyone unpaid; February: whoever
//    is still unpaid 30 days later). From March on only the bell + push.
// Safe to call by anyone: public.claim_push hands out a notification only once and only within
// 10 minutes of its creation, so a caller can at most send an existing notification a bit early.
// VAPID keys come from Vault (public.push_config, service role only). Email uses SMTP_USER/SMTP_PASS.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";
import nodemailer from "npm:nodemailer@6.9.16";

const SITE = Deno.env.get("SITE_URL") ?? "https://vv-pika-winterthur.vercel.app";
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

// Which member page a notification opens
const TAB: Record<string, string> = {
  kujtese_pagese: "invoices", event_i_ri: "events", njoftim_i_ri: "news", sondazh_i_ri: "polls",
};

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  let id: number;
  try { id = Number((await req.json()).id); } catch { return json({ error: "invalid_body" }, 400); }
  if (!id) return json({ error: "invalid_body" }, 400);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: rows, error } = await db.rpc("claim_push", { p_id: id });
  if (error) return json({ error: "claim_failed" }, 500);
  const n = rows?.[0];
  if (!n) return json({ ok: true, skipped: "already_sent_or_old" });

  const { data: cfg } = await db.rpc("push_config");
  const result: Record<string, unknown> = { push: 0 };

  // 1. Web Push to all devices of the member
  if (cfg?.public && cfg?.private && n.member_id) {
    webpush.setVapidDetails(SITE, cfg.public, cfg.private);
    const { data: subs } = await db.from("push_subscriptions").select("id,endpoint,p256dh,auth").eq("member_id", n.member_id);
    const payload = JSON.stringify({ title: n.title, body: n.body, tab: TAB[n.kind] ?? "home", tag: `${n.kind}-${n.id}` });
    for (const s of subs ?? []) {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 86400 });
        (result.push as number)++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) await db.from("push_subscriptions").delete().eq("id", s.id);
      }
    }
  }

  // 2. Fee reminder by email in January and February
  const month = new Date().getUTCMonth() + 1;
  if (n.kind === "kujtese_pagese" && (month === 1 || month === 2) && n.member_id) {
    const user = Deno.env.get("SMTP_USER"), pass = Deno.env.get("SMTP_PASS");
    const { data: m } = await db.from("members").select("name,email,pay,status").eq("id", n.member_id).maybeSingle();
    if (user && pass && m?.email && m.pay === "papaguar" && m.status === "aktiv") {
      const year = new Date().getFullYear();
      const ref = `VV-${n.member_id < 1000 ? String(n.member_id).padStart(3, "0") : n.member_id}-${year}`;
      const twint = cfg?.twint ? `<tr><td style="padding:4px 0;color:#5A524E">TWINT</td><td style="padding:4px 0"><b>${esc(cfg.twint)}</b></td></tr>` : "";
      const html = `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;color:#171210">
  <div style="background:#E2231A;color:#fff;padding:18px 24px;border-radius:10px 10px 0 0">
    <div style="font-size:13px;letter-spacing:1px;text-transform:uppercase">Lëvizja VETËVENDOSJE!</div>
    <div style="font-size:20px;font-weight:bold">Pika Zürich</div></div>
  <div style="border:1px solid #e5e2dd;border-top:none;padding:24px;border-radius:0 0 10px 10px">
    <h2 style="margin:0 0 12px;font-size:20px">Përshëndetje ${esc(String(m.name).split(" ")[0])},</h2>
    <p style="font-size:15px;line-height:1.6">${month === 1
      ? `filloi viti i ri i anëtarësisë. Kuota vjetore për <b>${year}</b> është tani e hapur.`
      : `kuota vjetore e anëtarësisë për <b>${year}</b> nuk është paguar ende. Të lutemi paguaje sa më shpejt.`}</p>
    <table style="font-size:15px;margin:12px 0">
      <tr><td style="padding:4px 16px 4px 0;color:#5A524E">Shuma</td><td style="padding:4px 0"><b>CHF 150</b></td></tr>
      ${twint}
      <tr><td style="padding:4px 16px 4px 0;color:#5A524E">Referenca</td><td style="padding:4px 0"><b>${ref}</b></td></tr>
    </table>
    <p style="margin:20px 0"><a href="${SITE}" style="background:#E2231A;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Paguaj te platforma</a></p>
    <p style="font-size:13px;color:#5A524E;line-height:1.6">Nëse e ke paguar tashmë, injoroje këtë email — kryesia e konfirmon pagesën së shpejti. Për pyetje, përgjigju këtij email-i.</p>
    <p style="font-size:15px;line-height:1.6;margin-top:20px">Faleminderit për kontributin!<br><b>Kryesia e Pikës Zürich</b></p>
  </div></div>`;
      try {
        const mail = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
        await mail.sendMail({ from: `"VV Pika Zürich" <${user}>`, to: m.email, subject: `Kuota e anëtarësisë ${year} — VV Pika Zürich`, html });
        result.email = 1;
      } catch { result.email = "failed"; }
    }
  }
  return json({ ok: true, ...result });
});
