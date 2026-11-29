"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { services } from "@/config/site";

export function EstimateForm() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("loading");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    if (response.ok) router.push("/thank-you"); else setState("error");
  }
  return <form onSubmit={submit} className="grid gap-5" aria-label="Request a free estimate">
    <input name="company" className="hidden" tabIndex={-1} autoComplete="off" />
    <div className="grid gap-5 sm:grid-cols-2">
      <Field name="name" label="Full Name" autoComplete="name" required />
      <Field name="phone" label="Phone Number" type="tel" autoComplete="tel" required />
      <Field name="email" label="Email Address" type="email" autoComplete="email" />
      <Field name="zip" label="ZIP Code" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" required />
    </div>
    <label className="field"><span className="field-label">Service Needed</span><select name="service" required className="field-control appearance-none"><option value="">Select a service</option>{services.map(service => <option key={service.slug} value={service.name}>{service.name}</option>)}</select></label>
    <label className="field"><span className="field-label">Project Description <span className="font-normal text-slate-400">(optional)</span></span><textarea name="description" className="field-control" placeholder="Tell us a little about your project" /></label>
    <label className="flex items-start gap-3 text-sm leading-6 text-slate-500"><input name="consent" value="yes" type="checkbox" required className="mt-1.5 h-4 w-4 accent-[#e30613]" /><span>I agree that A1 Electrical may contact me about this request. Message and data rates may apply.</span></label>
    {state === "error" && <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">We couldn&apos;t send the request. Please call (916) 482-3400 and our team will help.</div>}
    <button disabled={state === "loading"} className="btn btn-red w-full disabled:cursor-wait disabled:opacity-70">{state === "loading" ? "Sending your request…" : "Request My Free Estimate"}</button>
    <p className="text-center text-xs leading-5 text-slate-400">Your information is used only to respond to this service request.</p>
  </form>;
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & { label: string };
function Field({ label, ...input }: FieldProps) { return <label className="field"><span className="field-label">{label}</span><input {...input} className="field-control" /></label>; }
