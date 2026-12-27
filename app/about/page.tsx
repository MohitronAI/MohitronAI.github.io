import Link from "next/link";
import Window from "@/components/Window";
import {
  aboutFacts,
  aboutJourney,
  aboutProfile,
  certification,
  education,
  experience,
  leadership,
  projects,
} from "@/lib/data";

export const metadata = { title: "About me — Mohit Nagarkar" };

export default function AboutPage() {
  const practicalProjectSlugs = [
    "green-model-advisor",
    "visionguide",
    "dagreement",
    "smartair",
    "intelliclimate",
    "shetisakha",
  ];
  const practicalProjects = practicalProjectSlugs.flatMap((slug) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });

  return (
    <Window title="About me" footRight={<span>AI/ML Engineer · Backend Developer</span>}>
      <h1 className="page-h1 about-hero-title">
        {aboutProfile.headline[0]}
        <br />
        {aboutProfile.headline[1]}
      </h1>
      <p className="page-lead about-lead">{aboutProfile.lead}</p>

      <dl className="facts about-facts">
        {aboutFacts.map((fact) => (
          <div className="fact-row" key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {aboutProfile.focus.map((section) => (
        <section className="about-section" key={section.title}>
          <h2 className="page-h2 about-h2">{section.title}</h2>
          <p className="body-copy about-copy">{section.description}</p>
          <div className="about-tags">
            {section.tags.map((tag) => (
              <span className="pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </section>
      ))}

      <section className="about-section">
        <h2 className="page-h2 about-h2">Practical Engineering</h2>
        <p className="body-copy about-copy">{aboutProfile.practicalLead}</p>
        <div className="about-project-list">
          {practicalProjects.map((project) => (
            <div className="about-project" key={project.slug}>
              <strong style={{ fontWeight: 500 }}>{project.title}</strong>
              <span className="muted">{project.shortDescription}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2 className="page-h2 about-h2">My Journey</h2>
        <ol className="about-journey">
          {aboutJourney.map((item) => (
            <li className="journey-step" key={item.step}>
              <span className="journey-num" aria-hidden="true">
                {item.step}
              </span>
              <div className="journey-body">
                <div className="journey-head">
                  <strong style={{ fontWeight: 500 }}>{item.title}</strong>
                  {item.period && <span className="muted">{item.period}</span>}
                </div>
                {item.lines.map((line) => (
                  <p className="journey-text" key={line}>
                    {line}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section">
        <h2 className="page-h2 about-h2">Experience</h2>
        <div className="about-entries">
          {experience.map((item) => (
            <div className="about-entry" key={item.role}>
              <div className="about-entry-head">
                <strong style={{ fontWeight: 500 }}>{item.role}</strong>
                <span className="pill about-entry-tag">{item.designation}</span>
              </div>
              <div className="about-entry-org">{item.org}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2 className="page-h2 about-h2">Education &amp; Leadership</h2>
        <div className="about-entries">
          {education.map((item) => (
            <div className="about-entry" key={item.school}>
              <div className="about-entry-head">
                <strong style={{ fontWeight: 500 }}>{item.degree}</strong>
                <span className="muted">{item.period}</span>
              </div>
              <p className="body-copy about-entry-detail">{item.school}</p>
              {item.university && (
                <p className="body-copy about-entry-detail">{item.university}</p>
              )}
            </div>
          ))}
        </div>
        <div className="about-leadership">
          {leadership.map((item) => (
            <div className="about-role-row" key={item.role}>
              <span className="body-copy about-role-title">{item.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2 className="page-h2 about-h2">Certification</h2>
        <p className="body-copy about-copy">
          <a href={certification.href} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
            {certification.title}
          </a>{" "}
          — {certification.issuer}
        </p>
      </section>

      <div className="rule" />
      <Link href="/contact" className="amber-btn">
        Write a message &gt;
      </Link>
    </Window>
  );
}
