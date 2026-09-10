// Storage + notification for /meta-business-support leads. Talks to Supabase's
// PostgREST endpoint and Resend's REST API directly via fetch — no SDK packages,
// so the service-role key and API key never leave the server, and the site's
// `connect-src 'self'` CSP doesn't need touching.

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const NOTIFY_TO = process.env.LEAD_NOTIFY_TO || "hello@lexnnovation.com";
const NOTIFY_FROM = process.env.LEAD_NOTIFY_FROM || "onboarding@resend.dev";

const SAVE_ERROR = "We couldn't save your request. Please try again, or message us on WhatsApp.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const USES_WHATSAPP = ["Yes", "No"];
const RUNS_META_ADS = ["Yes", "No", "Sometimes"];
const REQUESTED_HELP = ["Meta Business Verification Support", "WhatsApp AI Receptionist", "Both", "Not sure"];

const ok = (extra) => Response.json({ ok: true, ...extra });
const bad = (error, fields) => Response.json({ ok: false, error, ...(fields && { fields }) }, { status: 400 });

function str(value, max) {
  if (typeof value !== "string") return "";
  // Strip control characters before trimming/capping.
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

function normalizePhone(raw) {
  const cleaned = String(raw ?? "").replace(/[^\d+]/g, "");
  const digits = cleaned.replace(/\+/g, "");
  if (cleaned.startsWith("+")) return `+${digits}`;
  if (digits.startsWith("233")) return `+${digits}`;
  if (digits.startsWith("0")) return `+233${digits.slice(1)}`;
  return digits ? `+${digits}` : "";
}

function parseFields(body) {
  return {
    full_name: str(body.full_name, 100),
    business_name: str(body.business_name, 120),
    whatsapp: normalizePhone(body.whatsapp),
    email: str(body.email, 160).toLowerCase(),
    industry: str(body.industry, 80),
    website_or_social: str(body.website_or_social, 200) || null,
    uses_whatsapp: str(body.uses_whatsapp, 20),
    runs_meta_ads: str(body.runs_meta_ads, 20),
    requested_help: str(body.requested_help, 60),
    description: str(body.description, 2000),
    referral_source: str(body.referral_source, 120) || null,
    utm_source: str(body.utm_source, 120) || null,
    utm_medium: str(body.utm_medium, 120) || null,
    utm_campaign: str(body.utm_campaign, 120) || null,
    utm_content: str(body.utm_content, 120) || null,
    status: "new", // never trust the client for this
  };
}

function validate(f) {
  const errors = {};
  if (f.full_name.length < 2) errors.full_name = "Enter your full name.";
  if (f.business_name.length < 2) errors.business_name = "Enter your business name.";
  const digitCount = (f.whatsapp.match(/\d/g) || []).length;
  if (digitCount < 7 || digitCount > 15) errors.whatsapp = "Enter a valid WhatsApp number.";
  if (!EMAIL_RE.test(f.email)) errors.email = "Enter a valid email address.";
  if (!f.industry) errors.industry = "Select your industry.";
  if (!USES_WHATSAPP.includes(f.uses_whatsapp)) errors.uses_whatsapp = "Choose one.";
  if (!RUNS_META_ADS.includes(f.runs_meta_ads)) errors.runs_meta_ads = "Choose one.";
  if (!REQUESTED_HELP.includes(f.requested_help)) errors.requested_help = "Choose one.";
  if (f.description.length < 10) errors.description = "Tell us a little more about what you need.";
  return errors;
}

function supabaseFetch(path, init = {}) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
}

async function notifyByEmail(f) {
  if (!RESEND_API_KEY) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: NOTIFY_FROM,
      to: [NOTIFY_TO],
      reply_to: f.email,
      subject: `New Meta support lead — ${f.business_name} (${f.requested_help})`,
      text: [
        `Full name: ${f.full_name}`,
        `Business: ${f.business_name}`,
        `WhatsApp: ${f.whatsapp}`,
        `Email: ${f.email}`,
        `Industry: ${f.industry}`,
        `Website/social: ${f.website_or_social || "—"}`,
        `Uses WhatsApp for enquiries: ${f.uses_whatsapp}`,
        `Runs Meta ads: ${f.runs_meta_ads}`,
        `Needs help with: ${f.requested_help}`,
        "",
        "Description:",
        f.description,
        "",
        `Referral: ${f.referral_source || "—"}`,
        `UTM: source=${f.utm_source || "—"} medium=${f.utm_medium || "—"} campaign=${f.utm_campaign || "—"} content=${f.utm_content || "—"}`,
      ].join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid request.");
  }
  if (!body || typeof body !== "object") return bad("Invalid request.");

  // Spam traps: a filled honeypot or an impossible fill time. Return a fake success —
  // a 400 would let a bot mutate-and-retry until it finds a shape that passes.
  const elapsed = Date.now() - Number(body.rendered_at);
  const honeypotFilled = str(body.company_website, 200).length > 0;
  if (honeypotFilled || !Number.isFinite(elapsed) || elapsed < 3000 || elapsed > 86400000) {
    console.warn("[leads] spam trap tripped");
    return ok();
  }

  const fields = parseFields(body);
  const errors = validate(fields);
  if (Object.keys(errors).length) {
    return bad("Please check the highlighted fields.", errors);
  }

  if (!SUPABASE_URL || !SERVICE_KEY) {
    console.error("[leads] Supabase env vars are not configured");
    return Response.json({ ok: false, error: SAVE_ERROR }, { status: 500 });
  }

  try {
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const dupeCheck = await supabaseFetch(
      `landingpage_leads?select=id&email=eq.${encodeURIComponent(fields.email)}&created_at=gte.${encodeURIComponent(since)}&limit=1`
    );
    if (dupeCheck.ok) {
      const existing = await dupeCheck.json();
      if (existing.length > 0) return ok({ duplicate: true });
    }

    const insertRes = await supabaseFetch("landingpage_leads", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(fields),
    });
    if (!insertRes.ok) {
      throw new Error(`supabase insert ${insertRes.status}: ${await insertRes.text()}`);
    }
  } catch (err) {
    console.error("[leads] storage failed", err);
    return Response.json({ ok: false, error: SAVE_ERROR }, { status: 500 });
  }

  // Notification is best-effort — the lead is already saved, so a Resend failure
  // must never surface as an error to the visitor.
  try {
    await notifyByEmail(fields);
  } catch (err) {
    console.error("[leads] notification failed", err);
  }

  return ok();
}
