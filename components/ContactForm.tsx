"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

const topics = ["Web app", "AI system", "Cloud & DevOps", "Code review", "Something else"];

type SubmissionState = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [from, setFrom] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<SubmissionState>("idle");
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;

    setState("sending");
    setStatus("Sending your message…");
    try {
      const response = await fetch("https://mohit-portfolio-contact.mohitnagarkar2005.workers.dev/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: from, email, about, message, website }),
      });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setState("error");
        setStatus(result.message || "We couldn't send your message. Please email directly instead.");
        return;
      }
      setState("success");
      setStatus(result.message || "Your message was sent. Thank you.");
    } catch {
      setState("error");
      setStatus("We couldn't send your message. Please email directly instead.");
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-busy={state === "sending"}>
      <div className="form-row">
        <span>To</span>
        <span>{profile.name}</span>
      </div>
      <div className="form-row">
        <label htmlFor="cf-from">From</label>
        <input
          id="cf-from"
          className="form-input"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
          placeholder="Your name"
          autoComplete="name"
          maxLength={120}
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          type="email"
          className="form-input"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="cf-about">About</label>
        <select
          id="cf-about"
          className="form-select"
          value={about}
          onChange={(event) => setAbout(event.target.value)}
          required
        >
          {topics.map((topic) => (
            <option key={topic} value={topic} style={{ background: "#020b14", color: "#ffb648" }}>
              {topic}
            </option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          className="form-textarea"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Write your message here..."
          rows={6}
          maxLength={5000}
          required
        />
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          name="website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <button type="submit" className="amber-btn" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send"}
      </button>
      {status && (
        <p
          className={`body-copy contact-form-status${state === "error" ? " is-error" : ""}`}
          style={{ marginTop: 12 }}
          role={state === "error" ? "alert" : "status"}
        >
          {status}
        </p>
      )}
    </form>
  );
}
