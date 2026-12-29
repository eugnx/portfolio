"use client";

import { useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/content";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  function openModal() {
    setStatus("idle");
    dialogRef.current?.showModal();
  }

  function closeModal() {
    dialogRef.current?.close();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ACCESS_KEY || status === "sending") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);
    setStatus("sending");
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: formData });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Unable to send");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (!ACCESS_KEY) {
    return <a className="button-primary" href={`mailto:${profile.email}`}>Email me <span aria-hidden>↗</span></a>;
  }

  return (
    <>
      <button ref={triggerRef} type="button" onClick={openModal} className="button-primary">Get in touch <span aria-hidden>↗</span></button>
      <dialog ref={dialogRef} aria-labelledby="contact-title" onClose={() => triggerRef.current?.focus()} onCancel={event => { if (status === "sending") event.preventDefault(); }} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-border bg-bg-card p-6 text-left text-text shadow-xl backdrop:bg-black/75 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 id="contact-title" className="text-2xl font-bold">Get in touch</h2>
          <button type="button" disabled={status === "sending"} onClick={closeModal} aria-label="Close contact form" className="rounded-md border border-border px-3 py-1 text-xl text-text-dim disabled:opacity-50">×</button>
        </div>
        <p className="mt-2 text-sm text-text-dim">Send an enquiry, or email me directly at <a className="break-all text-accent-light underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
        {status === "success" ? (
          <div role="status" className="mt-6 rounded-lg border border-accent-light/30 p-4">
            <p className="font-bold text-accent-light">Message sent.</p>
            <p className="mt-1 text-text-dim">Thanks for reaching out. I&apos;ll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
            <input name="subject" type="hidden" value="Portfolio enquiry" />
            <div><label htmlFor="contact-name" className="form-label">Name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={120} disabled={status === "sending"} className="form-input" /></div>
            <div><label htmlFor="contact-email" className="form-label">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={status === "sending"} className="form-input" /></div>
            <div><label htmlFor="contact-message" className="form-label">Message</label><textarea id="contact-message" name="message" rows={4} required maxLength={4000} disabled={status === "sending"} className="form-input resize-y" /></div>
            <p className="text-xs text-text-dim">Your message is delivered through Web3Forms.</p>
            {status === "error" && <p role="alert" className="text-sm text-red-300">Your message could not be sent. Please try again or email me directly.</p>}
            <button type="submit" disabled={status === "sending"} className="button-primary w-full justify-center disabled:opacity-60">{status === "sending" ? "Sending…" : "Send message"}</button>
          </form>
        )}
      </dialog>
    </>
  );
}
