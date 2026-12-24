import PrintButton from "@/components/PrintButton";
import Window from "@/components/Window";
import { certification, education, leadership, profile, skills } from "@/lib/data";

export const metadata = { title: "CV — Mohit Nagarkar" };

export default function CvPage() {
  return (
    <Window title="CV" footRight={<span>Print or save as PDF</span>}>
      <h1 className="page-h1">CV</h1>
      <p className="page-lead" style={{ marginTop: 18 }}>
        {profile.name} — {profile.role}
        <br />
        {profile.location} · {profile.email}
      </p>

      <section className="cv-section">
        <h2>Profile</h2>
        <p className="body-copy">{profile.intro}</p>
      </section>

      <section className="cv-section">
        <h2>Education</h2>
        {education.map((item) => (
          <div className="cv-item" key={item.school}>
            <div className="cv-top">
              <strong style={{ fontWeight: 500 }}>{item.degree}</strong>
              <span>{item.period}</span>
            </div>
            <div className="cv-sub">{item.school}</div>
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h2>Leadership</h2>
        {leadership.map((item) => (
          <div className="cv-item" key={item.org}>
            <div className="cv-top">
              <strong style={{ fontWeight: 500 }}>{item.role}</strong>
              <span>{item.period}</span>
            </div>
            <div className="cv-sub">{item.org}</div>
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h2>Certification</h2>
        <div className="cv-item">
          <div className="cv-top">
            <a
              href={certification.href}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "underline" }}
            >
              {certification.title}
            </a>
            <span>{certification.issuer}</span>
          </div>
        </div>
      </section>

      <section className="cv-section">
        <h2>Skills</h2>
        {Object.entries(skills).map(([group, items]) => (
          <div className="skill-group" key={group}>
            <strong>{group.charAt(0).toUpperCase() + group.slice(1)}</strong>
            {items.join(" · ")}
          </div>
        ))}
      </section>

      <div className="rule" />
      <div style={{ display: "flex", gap: 10 }}>
        <PrintButton />
        <a
          href={certification.href}
          target="_blank"
          rel="noreferrer"
          className="ghost-btn"
        >
          Certification PDF
        </a>
      </div>
    </Window>
  );
}
