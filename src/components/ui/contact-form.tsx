"use client";

import { useState } from "react";
import { profile } from "@/content/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill out your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setErrorMsg("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius)] border border-line bg-surface p-6 sm:p-8"
      noValidate
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-muted/60 focus:border-ember focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-muted/60 focus:border-ember focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me what you're working on..."
            className="mt-2 w-full resize-y rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-muted/60 focus:border-ember focus:outline-none"
          />
        </div>

        {status === "error" && (
          <p className="font-mono text-xs text-ember">{errorMsg}</p>
        )}

        {status === "sent" && (
          <p className="font-mono text-xs text-bone-dim">
            Opened your email client with a pre-filled draft to{" "}
            <span className="text-ember">{profile.email}</span>.
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-md border border-ember/50 bg-ember/10 px-5 py-3 font-mono text-sm text-bone transition-colors hover:border-ember hover:bg-ember/20"
        >
          Send message
        </button>
      </div>
    </form>
  );
}
