import Link from "next/link";
import AboutProcess from "@/components/AboutProcess";
import Window from "@/components/Window";
import {
  aboutFacts,
  certification,
  education,
  kindWords,
  leadership,
  profile,
  timeline,
} from "@/lib/data";

export const metadata = { title: "About me — Mohit Nagarkar" };

export default function AboutPage() {
  return (
    <Window title="About me" footRight={<span>Placeholder copy marked in soft amber</span>}>
      <h1 className="page-h1">About</h1>
      <p className="page-lead">{profile.aboutLead}</p>

      <div className="about-intro">
        <div className="body-copy placeholder">
          {profile.aboutBody.map((paragraph) => (
            <p key={paragraph} style={{ margin: "0 0 20px" }}>
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="facts">
          {aboutFacts.map((fact) => (
            <div className="fact-row" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h2 className="page-h2">How a project runs</h2>
      <AboutProcess />

      <h2 className="page-h2">Timeline</h2>
      <div className="timeline-list">
        {timeline.map((item) => (
          <div className="timeline-row" key={item.year}>
            <span className="year">{item.year}</span>
            <span className="body-copy">{item.text}</span>
          </div>
        ))}
      </div>

      <h2 className="page-h2">Education &amp; leadership</h2>
      <div className="timeline-list">
        {education.map((item) => (
          <div className="timeline-row" key={item.school}>
            <span className="year" style={{ fontSize: 36 }}>
              {item.year}
            </span>
            <span className="body-copy">
              {item.degree}
              <br />
              <span className="muted">{item.school} · {item.period}</span>
            </span>
          </div>
        ))}
        {leadership.map((item) => (
          <div className="timeline-row" key={item.org}>
            <span className="year" style={{ fontSize: 36 }}>
              {item.period.split(" ")[0]}
            </span>
            <span className="body-copy">
              {item.role} — {item.org}
              <br />
              <span className="muted">{item.period}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="body-copy" style={{ marginTop: 20 }}>
        Certification:{" "}
        <a href={certification.href} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
          {certification.title}
        </a>{" "}
        — {certification.issuer}
      </p>

      <h2 className="page-h2">Clients</h2>
      <div className="clients-list placeholder">
        <span className="client-name">Placeholder</span>
        <span className="client-name">Placeholder</span>
        <span className="client-name">Placeholder</span>
        <span className="client-name">Placeholder</span>
      </div>

      <h2 className="page-h2">Kind words</h2>
      <div className="window-foot" style={{ borderTop: 0, padding: "0 0 6px", height: "auto" }}>
        <span>Inbox</span>
        <div className="foot-right">{kindWords.length} messages</div>
      </div>
      {kindWords.map((note) => (
        <div className="inbox-card" key={note.org}>
          <div className="inbox-head">
            <strong style={{ fontWeight: 500 }}>{note.from}</strong>
            <span className="muted">{note.org}</span>
          </div>
          <p className="inbox-text placeholder">{note.text}</p>
        </div>
      ))}

      <div className="rule" />
      <Link href="/contact" className="amber-btn">
        Write a message &gt;
      </Link>
    </Window>
  );
}
