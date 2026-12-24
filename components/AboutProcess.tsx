"use client";

import { useState } from "react";
import { processSteps } from "@/lib/data";

export default function AboutProcess() {
  const [active, setActive] = useState(0);
  const step = processSteps[active];

  return (
    <div>
      <div className="step-list" role="tablist" aria-label="How a project runs">
        {processSteps.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            className="step-row"
            aria-selected={index === active}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          >
            <span className="step-name">{item.title}</span>
            <span className="step-time">{item.timing}</span>
          </button>
        ))}
      </div>

      <div className="step-detail" role="tabpanel" aria-label={step.title}>
        <h3>{step.title}</h3>
        <p className="body-copy" style={{ margin: 0 }}>
          {step.timing}
        </p>
        <p className="body-copy" style={{ margin: 0 }}>
          {step.detail}
        </p>
        <p className="body-copy placeholder" style={{ margin: 0 }}>
          You get: {step.youGet}
        </p>
      </div>

      <div className="nav-pair">
        <button
          type="button"
          className="ghost-btn"
          disabled={active === 0}
          onClick={() => setActive((i) => Math.max(0, i - 1))}
          style={{ opacity: active === 0 ? 0.4 : 1 }}
        >
          Back
        </button>
        <button
          type="button"
          className="amber-btn"
          disabled={active === processSteps.length - 1}
          onClick={() => setActive((i) => Math.min(processSteps.length - 1, i + 1))}
          style={{ opacity: active === processSteps.length - 1 ? 0.4 : 1 }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
