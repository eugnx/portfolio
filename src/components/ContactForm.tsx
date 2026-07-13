"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [render, setRender] = useState(false);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = () => {
    setStatus("idle");
    setRender(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  };

  const closeModal = () => {
    setOpen(false);
    window.setTimeout(() => setRender(false), 300);
  };

  useEffect(() => {
    if (!render) return;

    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [render]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!ACCESS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="inline-flex items-center gap-2 font-mono text-sm bg-accent-light text-bg px-8 py-4 rounded-full hover:bg-accent transition-colors"
      >
        Get in touch
      </button>

      {render &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${
              open ? "opacity-100" : "opacity-0"
            }`}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-form-title"
            className={`relative w-full max-w-md rounded-3xl border border-border bg-bg-card p-8 shadow-[0_0_0_1px_rgba(163,230,53,0.1),0_20px_60px_rgba(0,0,0,0.6)] transition-all duration-300 ${
              open ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={closeModal}
              className="absolute top-5 right-5 text-text-dim hover:text-accent-light transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            {status === "success" ? (
              <div className="py-6 text-center">
                <p className="text-accent-light text-4xl mb-4">&#10003;</p>
                <h3 className="text-xl font-bold mb-2">Message sent</h3>
                <p className="text-text-dim text-sm">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <h3 id="contact-form-title" className="text-xl font-bold mb-1">
                  Get in touch
                </h3>
                <p className="text-text-dim text-sm mb-6">
                  Fill in the form below and I&apos;ll reply as soon as I can.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                  <input type="hidden" name="subject" value="New message from portfolio contact form" />

                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-text-dim mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      disabled={status === "sending"}
                      className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-accent-light disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-text-dim mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      disabled={status === "sending"}
                      className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-accent-light disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono text-text-dim mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      disabled={status === "sending"}
                      className="w-full resize-none rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-accent-light disabled:opacity-50"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-400">
                      {ACCESS_KEY
                        ? "Something went wrong sending your message. Please try again."
                        : "The contact form isn't configured yet — add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env.local."}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full font-mono text-sm bg-accent-light text-bg py-3 rounded-full hover:bg-accent transition-colors disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>
                </form>
              </>
            )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
