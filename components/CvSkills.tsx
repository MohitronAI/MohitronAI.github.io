"use client";

import { useState } from "react";
import { skillCategories } from "@/lib/data";

export default function CvSkills() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="cv-skill-directory">
      {skillCategories.map((category) => {
        const isOpen = openId === category.id;
        return (
          <div
            className={`cv-skill-item${category.primary ? " cv-skill-item-primary" : ""}${isOpen ? " is-open" : ""}`}
            key={category.id}
          >
            <button
              type="button"
              className="cv-skill-trigger"
              aria-expanded={isOpen}
              aria-controls={`cv-skill-panel-${category.id}`}
              onClick={() => setOpenId(isOpen ? null : category.id)}
            >
              <span className="cv-skill-num" aria-hidden="true">
                {category.number}
              </span>
              <span className="cv-skill-title">{category.title}</span>
              {category.primary && <span className="cv-skill-primary-tag">Primary</span>}
              <svg
                className="cv-skill-arrow"
                viewBox="0 0 12 12"
                shapeRendering="crispEdges"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M3 1 L8 6 L3 11" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <div
              className="cv-skill-panel"
              id={`cv-skill-panel-${category.id}`}
              data-open={isOpen}
              aria-hidden={!isOpen}
            >
              <div className="cv-skill-panel-inner">
                <div className="cv-skill-chips">
                  {category.items.map((item) => (
                    <span className="cv-skill-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
