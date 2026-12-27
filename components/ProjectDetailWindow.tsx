"use client";

import { useEffect } from "react";
import { ProjectGlyph } from "./PixelIcon";
import Window from "./Window";
import { useWindowUI } from "./WindowUIContext";

const linkLabels: Array<[string, string]> = [
  ["liveDemo", "Open live demo"],
  ["repository", "Open repository"],
  ["documentation", "Open documentation"],
  ["demoVideo", "Open demo video"],
];

export default function ProjectDetailWindow() {
  const {
    projectDetail,
    closeProjectDetail,
    toggleProjectDetailSize,
    minimizeProjectDetail,
  } = useWindowUI();
  const active = Boolean(projectDetail && !projectDetail.minimized);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeProjectDetail();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [active, closeProjectDetail]);

  if (!projectDetail) return null;
  const { project } = projectDetail;
  const cover = project.gallery?.cover;
  const links = linkLabels.flatMap(([key, label]) => {
    const href = project.links?.[key as keyof NonNullable<typeof project.links>];
    return href ? [{ key, label, href }] : [];
  });
  const cs = project.caseStudy;

  return (
    <Window
      title={project.title}
      parentLabel="Work"
      className="crt-window-project-detail"
      initialFocus
      size={projectDetail.size}
      minimized={projectDetail.minimized}
      onMinimize={minimizeProjectDetail}
      onToggleSize={toggleProjectDetailSize}
      onClose={closeProjectDetail}
      closeLabel={`Close ${project.title} details`}
      footLeft={
        <button
          type="button"
          className="ghost-btn"
          style={{ padding: "2px 9px", fontSize: 15 }}
          onClick={closeProjectDetail}
        >
          &lt; Work
        </button>
      }
    >
      <article className="project-detail">
        <div className="project-detail-hero">
          <div className="project-detail-hero-info">
            <header className="project-detail-head">
              <h2>{project.title}</h2>
              {(project.year !== undefined || project.category) && (
                <p className="project-detail-meta">
                  {project.year !== undefined && <span>{project.year}</span>}
                  {project.category && <span>{project.category}</span>}
                </p>
              )}
            </header>

            {project.shortDescription && (
              <p className="project-detail-description">{project.shortDescription}</p>
            )}

            {links.length > 0 && (
              <nav className="project-detail-links" aria-label={`${project.title} links`}>
                {links.map((link) => (
                  <a
                    key={link.key}
                    className="ghost-btn project-detail-link"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ))}
              </nav>
            )}
          </div>

          <figure className="project-detail-cover">
            {cover ? (
              <img src={cover.src} alt={cover.alt} />
            ) : (
              project.glyph !== "generic" && <ProjectGlyph glyph={project.glyph} />
            )}
          </figure>
        </div>

        {cs?.overview && (
          <section className="project-detail-section">
            <h3>Overview</h3>
            <p>{cs.overview}</p>
          </section>
        )}

        {cs?.problem && (
          <section className="project-detail-section">
            <h3>The Problem</h3>
            <p>{cs.problem}</p>
          </section>
        )}

        {cs?.solution && (
          <section className="project-detail-section">
            <h3>Solution</h3>
            <p>{cs.solution}</p>
          </section>
        )}

        {cs?.keyFeatures && cs.keyFeatures.length > 0 && (
          <section className="project-detail-section">
            <h3>Key Features</h3>
            <ul className="project-detail-list">
              {cs.keyFeatures.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </section>
        )}

        {cs?.technologyStack && cs.technologyStack.length > 0 && (
          <section className="project-detail-section">
            <h3>Technology Stack</h3>
            <div className="project-detail-tags">
              {cs.technologyStack.map((tech, idx) => (
                <span key={idx} className="project-detail-tag">{tech}</span>
              ))}
            </div>
          </section>
        )}

        {cs?.architecture && (
          <section className="project-detail-section">
            <h3>System Architecture</h3>
            <p>{cs.architecture}</p>
          </section>
        )}

        {cs?.developmentProcess && (
          <section className="project-detail-section">
            <h3>Development Process</h3>
            <p>{cs.developmentProcess}</p>
          </section>
        )}

        {cs?.challenges && cs.challenges.length > 0 && (
          <section className="project-detail-section">
            <h3>Challenges & Engineering</h3>
            <ul className="project-detail-list">
              {cs.challenges.map((ch, idx) => (
                <li key={idx}>{ch}</li>
              ))}
            </ul>
          </section>
        )}

        {cs?.outcomes && cs.outcomes.length > 0 && (
          <section className="project-detail-section">
            <h3>Outcomes & Status</h3>
            <ul className="project-detail-list">
              {cs.outcomes.map((out, idx) => (
                <li key={idx}>{out}</li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </Window>
  );
}
