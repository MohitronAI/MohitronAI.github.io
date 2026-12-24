"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/data";
import { ProjectGlyph } from "./PixelIcon";

export default function WorkGrid() {
  const [newest, setNewest] = useState(true);
  const ordered = newest ? projects : [...projects].reverse();
  const label = newest ? "Newest first" : "Oldest first";

  return (
    <>
      <div className="window-foot" style={{ borderTop: 0, padding: "0 0 6px", height: "auto" }}>
        <span>Selected work · {projects.length} items</span>
        <div className="foot-right">
          <button type="button" className="foot-btn" onClick={() => setNewest((n) => !n)}>
            {label}
          </button>
        </div>
      </div>
      <div className="work-grid">
        {ordered.map((project) => {
          const external = project.href.startsWith("http");
          const inner = (
            <>
              <div className="work-thumb">
                <ProjectGlyph glyph={project.glyph} />
              </div>
              <div className="work-meta">
                <span className="work-name">{project.title}</span>
                <span className="work-kind">{project.kind}</span>
                <span className="work-year">{project.year}</span>
              </div>
            </>
          );
          return external ? (
            <a
              key={project.id}
              className="work-card"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} — ${project.kind} (opens in new tab)`}
            >
              {inner}
            </a>
          ) : (
            <Link key={project.id} className="work-card" href={project.href}>
              {inner}
            </Link>
          );
        })}
      </div>
    </>
  );
}
