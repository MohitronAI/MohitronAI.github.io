"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { ProjectGlyph } from "./PixelIcon";
import Window from "./Window";
import { useWindowUI } from "./WindowUIContext";

export default function WorkGrid() {
  const [newest, setNewest] = useState(true);
  const { openProjectDetail } = useWindowUI();
  const ordered = [...projects].sort((a, b) => {
    const yearOrder = (a.year ?? 0) - (b.year ?? 0);
    return newest ? -yearOrder : yearOrder;
  });
  const label = newest ? "Newest first" : "Oldest first";

  return (
    <Window
      title="Work"
      footRight={
        <button type="button" className="foot-btn work-sort" onClick={() => setNewest((n) => !n)}>
          <span className="sr-only">Sort projects: </span>
          {label}
        </button>
      }
    >
      <div className="work-gallery">
        <h1 className="sr-only">Work</h1>
        <ul className="work-grid" role="list">
          {ordered.map((project) => {
            const cover = project.gallery?.cover;
            return (
              <li key={project.id}>
                <button
                  type="button"
                  className="work-card"
                  data-project={project.slug}
                  aria-label={`Open ${project.title} details`}
                  onClick={(event) => openProjectDetail(project, event.currentTarget)}
                >
                  <span className="work-thumb">
                    {cover ? (
                      <img src={cover.src} alt={cover.alt} loading="lazy" />
                    ) : (
                      project.glyph !== "generic" && <ProjectGlyph glyph={project.glyph} />
                    )}
                  </span>
                  <span className="work-meta">
                    <span className="work-name">{project.title}</span>
                    {project.year !== undefined && <span className="work-year">{project.year}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Window>
  );
}
