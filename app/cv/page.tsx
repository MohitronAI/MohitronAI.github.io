import CvSkills from "@/components/CvSkills";
import Window from "@/components/Window";
import { certification, education, experience, leadership, masterResume, profile } from "@/lib/data";

export const metadata = { title: "CV — Mohit Nagarkar" };

export default function CvPage() {
  const [emailLocal, emailDomain] = profile.email.split("@");

  return (
    <Window title="CV" footRight={<span>Master resume PDF</span>}>
      <h1 className="page-h1">CV</h1>
      <p className="page-lead cv-lead" style={{ marginTop: 18 }}>
        {profile.name} — {profile.role}
        <br />
        {profile.location} · <span className="cv-email">{emailLocal}<wbr />@<wbr />{emailDomain}</span>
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
            {item.university && <div className="cv-sub">{item.university}</div>}
          </div>
        ))}
      </section>

      <section className="cv-section">
        <h2>Experience</h2>
        <div className="cv-exp-list">
          {experience.map((item) => (
            <div className="cv-exp-item" key={item.role}>
              <div className="cv-exp-head">
                <strong className="cv-exp-role">{item.role}</strong>
                <span className="pill cv-exp-tag">{item.designation}</span>
              </div>
              <div className="cv-exp-org">{item.org}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section">
        <h2>Leadership</h2>
        <div className="cv-leadership">
          {leadership.map((item) => (
            <div className="cv-leadership-row" key={item.role}>
              <span className="cv-leadership-role">{item.role}</span>
            </div>
          ))}
        </div>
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
        <CvSkills />
      </section>

      <div className="rule" />
      <div style={{ display: "flex", gap: 10 }}>
        <a href={masterResume.href} download={masterResume.filename} className="amber-btn">
          Download CV
        </a>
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
