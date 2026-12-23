"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";

type InquiryKind = "contact" | "project";
type Props = { open: boolean; kind: InquiryKind; onClose: () => void };

export default function InquiryDialog({ open, kind, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) { setStatus("idle"); setMessage(""); }
  }, [open, kind]);

  if (!open) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, kind }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
      setMessage("Thanks for reaching out. Your inquiry has been received.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We couldn’t send your inquiry right now. Please email hello@avyanova.com instead.");
    }
  }

  return (
    <div className="inquiry-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="inquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="inquiry-title" tabIndex={-1} ref={dialogRef}>
        <button type="button" className="inquiry-close" onClick={onClose} aria-label="Close inquiry form"><X size={22} /></button>
        {status === "sent" ? (
          <div className="inquiry-success"><p className="eyebrow">Message received</p><h2 id="inquiry-title">Thank you for reaching out.</h2><p role="status">{message}</p><button className="pill" type="button" onClick={onClose}>Close</button></div>
        ) : (
          <>
            <p className="eyebrow">{kind === "project" ? "Start a project" : "Contact AvyaNova"}</p>
            <h2 id="inquiry-title">{kind === "project" ? "Tell us what you’re planning." : "How can we help?"}</h2>
            <p className="inquiry-intro">Share a little context and we’ll follow up by email.</p>
            <form className="inquiry-form" onSubmit={submit}>
              <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
              <label>Work email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
              <label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={160} /></label>
              <label>What can we help with?<select name="topic" defaultValue={kind === "project" ? "New project" : "General inquiry"}><option>General inquiry</option><option>New project</option><option>Software development</option><option>Cloud and DevOps</option><option>AI and automation</option><option>IT consulting</option><option>Other</option></select></label>
              <label className="inquiry-message">Project or message<textarea name="details" required minLength={10} maxLength={4000} rows={4} /></label>
              <label className="inquiry-trap" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
              <p className="inquiry-privacy">Please don’t include passwords, payment details, or other sensitive information. See our <a href="/privacy/">Privacy notice</a>.</p>
              <button className="pill inquiry-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send inquiry"}</button>
              {status === "error" && <p className="inquiry-error" role="alert">{message}</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
