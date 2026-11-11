"use client";

import { useState } from "react";
import { enquiryTypes, feedbackCategories, industries } from "@/lib/content";

const input =
  "mt-1.5 w-full rounded-xl border border-navy-900/25 bg-white px-4 py-3 text-sm text-navy-900 outline-none focus:border-magenta-600 focus:ring-2 focus:ring-magenta-600/20 aria-[invalid=true]:border-magenta-700";
const labelCls = "block text-sm font-medium text-navy-900";

type State = "idle" | "sending" | "done" | "error";

function Field({ label, name, error, children, wide }: { label: string; name: string; error?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className={labelCls}>{label}</label>
      {children}
      {error && <p id={`${name}-err`} className="mt-1 text-sm text-magenta-700">{error}</p>}
    </div>
  );
}

function useSubmit(endpoint: string) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrors({});
    setMessage("");
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(e.currentTarget) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return setState("done");
      setErrors(data.errors ?? {});
      setMessage(data.error ?? (data.errors ? "Please check the highlighted fields." : "We could not send this. Please try again."));
      setState("error");
    } catch {
      setMessage("Network error. Please check your connection and try again.");
      setState("error");
    }
  }
  return { state, errors, message, submit, reset: () => setState("idle") };
}

function Status({ state, message, doneTitle, doneCopy, onReset }: { state: State; message: string; doneTitle: string; doneCopy: string; onReset: () => void }) {
  if (state === "done")
    return (
      <div role="status" className="rounded-xl border border-navy-900/15 bg-white p-8">
        <h2 className="font-display text-2xl font-bold text-navy-900">{doneTitle}</h2>
        <p className="mt-3 text-navy-800/80">{doneCopy}</p>
        <button onClick={onReset} className="mt-6 rounded-full border border-navy-900/20 px-4 py-2 text-sm font-semibold text-navy-900">Send another</button>
      </div>
    );
  if (state === "error" && message)
    return <p role="alert" className="mb-4 rounded-xl border border-magenta-600 bg-magenta-50 px-4 py-3 text-sm text-magenta-800">{message}</p>;
  return null;
}

export function EnquiryForm({ defaults }: { defaults: { type?: string; interest?: string; deployment?: string } }) {
  const f = useSubmit("/api/enquiry");
  const e = f.errors;
  const type = enquiryTypes.includes(defaults.type ?? "") ? defaults.type : "";
  if (f.state === "done")
    return <Status state="done" message="" doneTitle="Enquiry sent" doneCopy="Thank you. We have emailed you an acknowledgement and will reply to your business email." onReset={f.reset} />;
  return (
    <form onSubmit={f.submit} noValidate className="rounded-2xl border border-navy-900/10 bg-white p-6 sm:p-10">
      <Status state={f.state} message={f.message} doneTitle="" doneCopy="" onReset={f.reset} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" error={e.name}><input id="name" name="name" required autoComplete="name" aria-invalid={!!e.name} className={input} /></Field>
        <Field label="Company / Organisation" name="company" error={e.company}><input id="company" name="company" required autoComplete="organization" aria-invalid={!!e.company} className={input} /></Field>
        <Field label="Business email" name="email" error={e.email}><input id="email" name="email" type="email" required autoComplete="email" aria-invalid={!!e.email} className={input} /></Field>
        <Field label="Phone number" name="phone"><input id="phone" name="phone" type="tel" autoComplete="tel" className={input} /></Field>
        <Field label="Industry" name="industry">
          <select id="industry" name="industry" defaultValue="" className={input}>
            <option value="">Select an industry</option>
            {industries.map((i) => <option key={i}>{i}</option>)}
            <option>Other</option>
          </select>
        </Field>
        <Field label="Enquiry type" name="type" error={e.type}>
          <select id="type" name="type" required defaultValue={type} aria-invalid={!!e.type} className={input}>
            <option value="" disabled>Select a type</option>
            {enquiryTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Product or service of interest" name="interest"><input id="interest" name="interest" defaultValue={defaults.interest ?? ""} className={input} /></Field>
        <Field label="Deployment preference" name="deployment">
          <select id="deployment" name="deployment" defaultValue={defaults.deployment ?? ""} className={input}>
            <option value="">Not applicable / not sure</option>
            <option>Non-IoT</option>
            <option>IoT</option>
          </select>
        </Field>
        <Field label="Requirement description" name="message" error={e.message} wide>
          <textarea id="message" name="message" rows={5} required aria-invalid={!!e.message} className={`${input} resize-y`} />
        </Field>
        <Field label="Attachment (optional, up to 5 MB)" name="attachment" error={e.attachment} wide>
          <input id="attachment" name="attachment" type="file" accept=".pdf,.png,.jpg,.jpeg,.csv,.xlsx,.xls,.docx,.txt" className={`${input} file:mr-4 file:rounded-md file:border-0 file:bg-mist-100 file:px-3 file:py-1.5`} />
        </Field>
        <div className="hidden" aria-hidden>
          <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>
      <button type="submit" disabled={f.state === "sending"} className="mt-6 w-full rounded-full bg-magenta-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-magenta-700 disabled:opacity-60 sm:w-auto">
        {f.state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

export function FeedbackForm() {
  const f = useSubmit("/api/feedback");
  const e = f.errors;
  if (f.state === "done")
    return <Status state="done" message="" doneTitle="Feedback sent" doneCopy="Thank you. Your feedback has been sent to the RotoAI team. We do not publish feedback without your approval." onReset={f.reset} />;
  return (
    <form onSubmit={f.submit} noValidate className="rounded-2xl border border-navy-900/10 bg-white p-6 sm:p-10">
      <Status state={f.state} message={f.message} doneTitle="" doneCopy="" onReset={f.reset} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={e.name}><input id="name" name="name" required autoComplete="name" aria-invalid={!!e.name} className={input} /></Field>
        <Field label="Organisation" name="organisation"><input id="organisation" name="organisation" autoComplete="organization" className={input} /></Field>
        <Field label="Email address" name="email" error={e.email}><input id="email" name="email" type="email" required autoComplete="email" aria-invalid={!!e.email} className={input} /></Field>
        <Field label="Feedback category" name="category" error={e.category}>
          <select id="category" name="category" required defaultValue="" aria-invalid={!!e.category} className={input}>
            <option value="" disabled>Select a category</option>
            {feedbackCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Related product or service" name="related"><input id="related" name="related" className={input} /></Field>
        <Field label="Rating (optional)" name="rating" error={e.rating}>
          <select id="rating" name="rating" defaultValue="" className={input}>
            <option value="">No rating</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
          </select>
        </Field>
        <Field label="Feedback message" name="message" error={e.message} wide>
          <textarea id="message" name="message" rows={5} required aria-invalid={!!e.message} className={`${input} resize-y`} />
        </Field>
        <div className="hidden" aria-hidden>
          <label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>
      <button type="submit" disabled={f.state === "sending"} className="mt-6 w-full rounded-full bg-magenta-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-magenta-700 disabled:opacity-60 sm:w-auto">
        {f.state === "sending" ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
