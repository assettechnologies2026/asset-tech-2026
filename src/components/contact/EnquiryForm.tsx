"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, AlertCircle, MessageCircle } from "lucide-react";
import { contactSchema, quoteSchema, type ContactInput, type QuoteInput } from "@/lib/validations";
import { categoryOptions } from "@/data/enquiry";
import { buttonClass } from "@/components/ui/LinkButton";
import { buildWhatsAppUrl, whatsappEnabled } from "@/lib/whatsapp";

type Props = { variant: "contact" | "quote"; defaultCategory?: string; defaultRequirement?: string };
type FormValues = ContactInput & Partial<Omit<QuoteInput, keyof ContactInput>> & { requirement?: string; quantity?: string; budget?: string };
type Status = { state: "idle" | "loading" | "success" | "error"; message?: string };

function Field({ label, error, optional, children }: { label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      <span>{label}{optional && <span className="font-normal text-mu"> (optional)</span>}</span>
      <div className="mt-1.5 font-normal">{children}</div>
      {error && <span role="alert" className="mt-1 block text-[13px] font-medium text-accent">{error}</span>}
    </label>
  );
}

export function EnquiryForm({ variant, defaultCategory = "", defaultRequirement = "" }: Props) {
  const isQuote = variant === "quote";
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [sentUrl, setSentUrl] = useState<string | null>(null); // WhatsApp link for the submitted data

  const { register, handleSubmit, reset, getValues, trigger, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(isQuote ? quoteSchema : contactSchema) as never,
    defaultValues: { type: variant, fullName: "", company: "", email: "", phone: "", category: defaultCategory, requirement: defaultRequirement, quantity: "", budget: "", message: "", website: "" } as FormValues,
  });

  const err = (k: string) => (errors as Record<string, { message?: string } | undefined>)[k]?.message;
  const invalid = (k: string) => (err(k) ? true : undefined);

  // Validate first, then open WhatsApp with the form details (no database save)
  async function sendOnWhatsApp() {
    const ok = await trigger();
    if (!ok) return;
    const url = buildWhatsAppUrl({ ...getValues(), type: variant });
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }

  async function onSubmit(values: FormValues) {
    setStatus({ state: "loading" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, type: variant }) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus({ state: "error", message: json.error ?? "Something went wrong. Please try again." });
        return;
      }
      setSentUrl(buildWhatsAppUrl({ ...values, type: variant })); // keep before reset() clears the form
      setStatus({ state: "success", message: isQuote ? "Thank you. We have received your quote request and will respond to your business email." : "Thank you. We have received your enquiry and will be in touch." });
      reset();
    } catch {
      setStatus({ state: "error", message: "Network error. Check your connection and try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-3xl border border-ln bg-sf p-8 text-center">
        <CheckCircle2 className="mx-auto text-royal" size={40} />
        <p className="mt-3 text-lg font-bold">{status.message}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {sentUrl && (
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", true)}>
              <MessageCircle size={16} aria-hidden="true" /> Also send on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => { setStatus({ state: "idle" }); setSentUrl(null); }} className={buttonClass("outline", true)}>Send another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4" aria-busy={status.state === "loading"}>
      <input type="hidden" {...register("type")} />
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={err("fullName")}><input className="field" autoComplete="name" aria-invalid={invalid("fullName")} {...register("fullName")} /></Field>
        <Field label="Company name" optional={!isQuote} error={err("company")}><input className="field" autoComplete="organization" aria-invalid={invalid("company")} {...register("company")} /></Field>
        <Field label="Business email" error={err("email")}><input type="email" className="field" autoComplete="email" aria-invalid={invalid("email")} {...register("email")} /></Field>
        <Field label="Phone number" optional error={err("phone")}><input type="tel" className="field" autoComplete="tel" aria-invalid={invalid("phone")} {...register("phone")} /></Field>
      </div>

      <Field label="Product category" optional={!isQuote} error={err("category")}>
        <select className="field" aria-invalid={invalid("category")} {...register("category")}>
          <option value="">Select a category</option>
          {categoryOptions.map((o) => <option key={o.slug} value={o.label}>{o.label}</option>)}
        </select>
      </Field>

      {isQuote && (
        <>
          <Field label="Product / service requirement" error={err("requirement")}><input className="field" placeholder="e.g. Business laptops, network switches" aria-invalid={invalid("requirement")} {...register("requirement")} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Estimated quantity" error={err("quantity")}><input className="field" placeholder="e.g. 25 units" aria-invalid={invalid("quantity")} {...register("quantity")} /></Field>
            <Field label="Budget" optional error={err("budget")}><input className="field" aria-invalid={invalid("budget")} {...register("budget")} /></Field>
          </div>
        </>
      )}

      <Field label="Message" optional={isQuote} error={err("message")}><textarea rows={4} className="field" aria-invalid={invalid("message")} {...register("message")} /></Field>

      {status.state === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-2xl border border-accent/40 bg-accent/10 p-3 text-sm font-medium"><AlertCircle size={18} className="mt-0.5 flex-none text-accent" />{status.message}</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status.state === "loading"} className={buttonClass("primary")}>
          {status.state === "loading" ? (<><Loader2 size={16} className="animate-spin" /> Sending…</>) : isQuote ? "Request quote" : "Send enquiry"}
        </button>
        {whatsappEnabled && (
          <button type="button" onClick={sendOnWhatsApp} disabled={status.state === "loading"} className={buttonClass("outline")}>
            <MessageCircle size={16} aria-hidden="true" /> Send on WhatsApp
          </button>
        )}
      </div>
    </form>
  );
}