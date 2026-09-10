"use client";
import { useEffect, useRef, useState } from "react";
import { site, metaSupport } from "@/lib/site";
import { track } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const initialValues = {
  full_name: "",
  business_name: "",
  whatsapp: "",
  email: "",
  industry: "",
  website_or_social: "",
  uses_whatsapp: "",
  runs_meta_ads: "",
  requested_help: "",
  description: "",
};

function validate(values) {
  const errors = {};
  if (values.full_name.trim().length < 2) errors.full_name = "Enter your full name.";
  if (values.business_name.trim().length < 2) errors.business_name = "Enter your business name.";
  const digits = (values.whatsapp.match(/\d/g) || []).length;
  if (digits < 7 || digits > 15) errors.whatsapp = "Enter a valid WhatsApp number, e.g. 020 823 3500.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.industry) errors.industry = "Select your industry.";
  if (!values.uses_whatsapp) errors.uses_whatsapp = "Choose one.";
  if (!values.runs_meta_ads) errors.runs_meta_ads = "Choose one.";
  if (!values.requested_help) errors.requested_help = "Choose one.";
  if (values.description.trim().length < 10) errors.description = "Tell us a little more (at least 10 characters).";
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm transition placeholder:text-zinc-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const invalidClass = "border-red-400 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70";
const labelClass = "mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-200";
const errorClass = "mt-1.5 text-sm text-red-600 dark:text-red-400";

function Field({ id, label, error, optional, children }) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className={labelClass}>
        {label} {optional && <span className="font-normal text-zinc-400">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

function PillGroup({ name, legend, options, value, error, onChange }) {
  return (
    <div className="mb-5" role="group" aria-labelledby={`${name}-legend`}>
      <span id={`${name}-legend`} className={labelClass}>
        {legend}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label key={opt} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="peer sr-only"
              aria-describedby={error ? `${name}-error` : undefined}
            />
            <span className="block rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/40 peer-focus-visible:ring-offset-2 dark:border-zinc-700 dark:text-zinc-300 dark:peer-checked:border-brand-500 dark:peer-checked:bg-brand-600">
              {opt}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function MetaSupportForm() {
  const formRef = useRef(null);
  const startedRef = useRef(false);
  const [values, setValues] = useState(initialValues);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const [meta, setMeta] = useState({
    renderedAt: null,
    referral_source: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
  });

  // Reading window.location and stamping the time-trap must happen after mount, not
  // during render — this page is statically prerendered at build time, so a value
  // computed during render would be the build timestamp, not the visitor's load time.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const attribution = {
      renderedAt: Date.now(),
      referral_source: params.get("ref") || "",
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      utm_content: params.get("utm_content") || "",
    };
    setMeta(attribution);
    track("meta_business_support_page_view", {
      referral_source: attribution.referral_source,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
    });
  }, []);

  useEffect(() => {
    function preselectReciva() {
      setValues((v) => ({ ...v, requested_help: "WhatsApp AI Receptionist" }));
    }
    window.addEventListener("metasupport:preselect-reciva", preselectReciva);
    return () => window.removeEventListener("metasupport:preselect-reciva", preselectReciva);
  }, []);

  function update(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  function markStarted() {
    if (!startedRef.current) {
      startedRef.current = true;
      track("lead_form_started");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "submitting" || !meta.renderedAt) return;

    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length) {
      setErrors(fieldErrors);
      track("lead_form_error", { reason: "validation" });
      const el = formRef.current?.elements?.[Object.keys(fieldErrors)[0]];
      (el?.focus ? el : el?.[0])?.focus();
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("submitting");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          referral_source: meta.referral_source,
          utm_source: meta.utm_source,
          utm_medium: meta.utm_medium,
          utm_campaign: meta.utm_campaign,
          utm_content: meta.utm_content,
          rendered_at: meta.renderedAt,
          company_website: honeypot,
        }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus("success");
        track("lead_form_submitted", {
          requested_help: values.requested_help,
          referral_source: meta.referral_source,
          utm_source: meta.utm_source,
        });
        return;
      }

      if (res.status === 400 && data?.fields) {
        setErrors(data.fields);
        setStatus("idle");
        track("lead_form_error", { reason: "server_validation" });
        return;
      }

      throw new Error(data?.error || "Request failed");
    } catch {
      setStatus("error");
      setServerError("We couldn't save your request. Please try again, or message us directly on WhatsApp.");
      track("lead_form_error", { reason: "network_or_server" });
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center dark:border-brand-800/40 dark:bg-brand-900/20">
        <h3 className="display text-2xl">Thanks — your request has been received.</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Someone from Lexnnovation will contact your business through WhatsApp to get started.
        </p>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-zinc-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Chat With Us on WhatsApp
        </a>
      </div>
    );
  }

  const errorList = Object.entries(errors).filter(([, msg]) => msg);

  return (
    <form ref={formRef} onSubmit={handleSubmit} onFocus={markStarted} noValidate className="mx-auto max-w-xl">
      {/* Honeypot — off-screen and out of tab order; real visitors never see or reach it. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input
          type="text"
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errorList.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800/50 dark:bg-red-900/20 dark:text-red-300"
        >
          <p className="font-semibold">Please check the highlighted fields:</p>
          <ul className="mt-1 list-inside list-disc">
            {errorList.map(([field, msg]) => (
              <li key={field}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800/50 dark:bg-red-900/20 dark:text-red-300"
        >
          <p>{serverError}</p>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold underline">
            Message us on WhatsApp instead
          </a>
        </div>
      )}

      <div className="sm:grid sm:grid-cols-2 sm:gap-x-4">
        <Field id="full_name" label="Full name" error={errors.full_name}>
          <input
            id="full_name"
            name="full_name"
            type="text"
            autoComplete="name"
            required
            value={values.full_name}
            onChange={(e) => update("full_name", e.target.value)}
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={errors.full_name ? "full_name-error" : undefined}
            className={`${inputClass} ${errors.full_name ? invalidClass : ""}`}
          />
        </Field>

        <Field id="business_name" label="Business name" error={errors.business_name}>
          <input
            id="business_name"
            name="business_name"
            type="text"
            autoComplete="organization"
            required
            value={values.business_name}
            onChange={(e) => update("business_name", e.target.value)}
            aria-invalid={Boolean(errors.business_name)}
            aria-describedby={errors.business_name ? "business_name-error" : undefined}
            className={`${inputClass} ${errors.business_name ? invalidClass : ""}`}
          />
        </Field>

        <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp}>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="020 823 3500"
            required
            value={values.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
            className={`${inputClass} ${errors.whatsapp ? invalidClass : ""}`}
          />
        </Field>

        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputClass} ${errors.email ? invalidClass : ""}`}
          />
        </Field>

        <Field id="industry" label="Industry / business type" error={errors.industry}>
          <select
            id="industry"
            name="industry"
            required
            value={values.industry}
            onChange={(e) => update("industry", e.target.value)}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? "industry-error" : undefined}
            className={`${inputClass} ${errors.industry ? invalidClass : ""}`}
          >
            <option value="">Select your industry</option>
            {metaSupport.form.industries.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>

        <Field id="website_or_social" label="Website or social media URL" optional>
          <input
            id="website_or_social"
            name="website_or_social"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="instagram.com/yourbusiness"
            value={values.website_or_social}
            onChange={(e) => update("website_or_social", e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>

      <PillGroup
        name="uses_whatsapp"
        legend="Do you currently use WhatsApp for customer enquiries?"
        options={metaSupport.form.usesWhatsapp}
        value={values.uses_whatsapp}
        error={errors.uses_whatsapp}
        onChange={(v) => update("uses_whatsapp", v)}
      />

      <PillGroup
        name="runs_meta_ads"
        legend="Do you currently run Facebook or Instagram ads?"
        options={metaSupport.form.runsMetaAds}
        value={values.runs_meta_ads}
        error={errors.runs_meta_ads}
        onChange={(v) => update("runs_meta_ads", v)}
      />

      <PillGroup
        name="requested_help"
        legend="What do you need help with?"
        options={metaSupport.form.requestedHelp}
        value={values.requested_help}
        error={errors.requested_help}
        onChange={(v) => update("requested_help", v)}
      />

      <Field id="description" label="Brief description of your current issue or business need" error={errors.description}>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          className={`${inputClass} resize-none ${errors.description ? invalidClass : ""}`}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 w-full rounded-full bg-zinc-950 px-9 py-4 text-center text-base font-semibold text-white shadow-sm transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        {status === "submitting" ? "Sending…" : "Get Free Support"}
      </button>
      <p className="mt-3 text-center text-xs text-zinc-500">
        Free — no card required. We&rsquo;ll follow up on WhatsApp.
      </p>
    </form>
  );
}
