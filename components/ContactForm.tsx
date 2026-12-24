"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

const topics = ["Web app", "AI system", "Cloud & DevOps", "Code review", "Something else"];

export default function ContactForm() {
  const [from, setFrom] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${about} — ${from || "New message"}`);
    const body = encodeURIComponent(
      `From: ${from}\nEmail: ${email}\nAbout: ${about}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit}>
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
          onChange={(e) => setFrom(e.target.value)}
          placeholder="Your name"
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
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="cf-about">About</label>
        <select
          id="cf-about"
          className="form-select"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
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
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          required
        />
      </div>
      <button type="submit" className="amber-btn">
        Send
      </button>
      {sent && (
        <p className="body-copy" style={{ marginTop: 12 }} role="status">
          Opening your email app with the message ready to send.
        </p>
      )}
    </form>
  );
}
