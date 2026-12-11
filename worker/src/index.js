// kcsoft-kontakt – Cloudflare Worker obsługujący formularze kontaktowe kcsoft.pl
// (strona główna i /panel-biura/).
//
// UWAGA: kod ODTWORZONY 2026-12-11 na podstawie opisu wdrożenia z 2026-12-09
// i formatu danych wysyłanych przez formularze. Oryginał jest tylko w edytorze
// Workera w panelu Cloudflare – przed nadpisaniem porównaj go z tym plikiem.
//
// Wejście: POST JSON { name, company, email, topic, message, consent, website }
// "website" to pułapka na boty (ukryte pole) – jeśli wypełnione, udajemy sukces.
// Wysyłka przez binding send_email "MAILER" (nadawca formularz@kcsoft.pl,
// odbiorca = zweryfikowany adres docelowy z Email Routing).

import { EmailMessage } from "cloudflare:email";

const FROM = "formularz@kcsoft.pl";
const ALLOWED = [/^https:\/\/(www\.)?kcsoft\.pl$/, /^https:\/\/([a-z0-9-]+\.)?kcsoft-25t\.pages\.dev$/];

function cors(origin) {
  const ok = origin && ALLOWED.some((r) => r.test(origin));
  return {
    "Access-Control-Allow-Origin": ok ? origin : "https://kcsoft.pl",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin) },
  });
}

const clean = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const encHeader = (s) => `=?UTF-8?B?${b64(s)}?=`;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== "POST") return json({ ok: false, error: "method" }, 405, origin);
    if (!ALLOWED.some((r) => r.test(origin))) return json({ ok: false, error: "origin" }, 403, origin);

    let d;
    try { d = await request.json(); } catch { return json({ ok: false, error: "json" }, 400, origin); }

    if (d.website) return json({ ok: true }, 200, origin); // pułapka na boty

    const name = clean(d.name, 120);
    const company = clean(d.company, 160);
    const email = clean(d.email, 160);
    const topic = clean(d.topic, 160) || "Kontakt ze strony";
    const message = String(d.message ?? "").trim().slice(0, 8000);

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !d.consent) {
      return json({ ok: false, error: "validation" }, 400, origin);
    }

    const to = env.TO_ADDRESS; // zweryfikowany adres docelowy (zmienna środowiskowa)
    const text =
      `Temat: ${topic}\nImię i nazwisko: ${name}\nFirma: ${company || "-"}\nE-mail: ${email}\n` +
      `Strona: ${origin}\n\n${message}\n`;

    const raw = [
      `From: "Formularz kcsoft.pl" <${FROM}>`,
      `To: <${to}>`,
      `Reply-To: <${email}>`,
      `Subject: ${encHeader(`[kcsoft.pl] ${topic} – ${name}`)}`,
      `Message-ID: <${crypto.randomUUID()}@kcsoft.pl>`,
      `Date: ${new Date().toUTCString()}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      b64(text).replace(/.{76}/g, "$&\r\n"),
    ].join("\r\n");

    try {
      await env.MAILER.send(new EmailMessage(FROM, to, raw));
      return json({ ok: true }, 200, origin);
    } catch (e) {
      console.error("send failed", e && e.message);
      return json({ ok: false, error: "send" }, 502, origin);
    }
  },
};
