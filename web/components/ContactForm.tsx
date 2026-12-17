"use client";

import { useState } from "react";
import { Heart } from "./Ornaments";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [fields, setFields] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending" });
    setFields({});
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFields(body.fields ?? {});
        setStatus({ state: "error", message: body.error ?? "Your message wasn’t sent. Try again in a moment." });
        return;
      }
      form.reset();
      setStatus({ state: "sent" });
    } catch {
      setStatus({ state: "error", message: `Your message wasn’t sent because the server couldn’t be reached. Email me at ${email} instead.` });
    }
  }

  if (status.state === "sent") {
    return (
      <div className="letter sent" role="status">
        <Heart size={36} className="sent-heart" />
        <h3>Message sent</h3>
        <p>Thank you for writing. I’ll reply to the email address you gave.</p>
        <button type="button" className="pill ghost" onClick={() => setStatus({ state: "idle" })}>
          Write another message
        </button>
      </div>
    );
  }

  const err = (k: string) => (fields[k] ? <span className="field-error" id={`${k}-err`}>{fields[k]}</span> : null);

  return (
    <form className="letter" onSubmit={onSubmit} noValidate>
      <label htmlFor="cf-name">Your name</label>
      <input id="cf-name" name="name" autoComplete="name" required aria-invalid={!!fields.name} aria-describedby={fields.name ? "name-err" : undefined} />
      {err("name")}

      <label htmlFor="cf-email">Your email</label>
      <input id="cf-email" name="email" type="email" autoComplete="email" required aria-invalid={!!fields.email} aria-describedby={fields.email ? "email-err" : undefined} />
      {err("email")}

      <label htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" rows={5} required aria-invalid={!!fields.message} aria-describedby={fields.message ? "message-err" : undefined} />
      {err("message")}

      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Leave this empty</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status.state === "error" && <p className="form-error" role="alert">{status.message}</p>}

      <button className="pill solid" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
