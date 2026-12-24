"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import WindowControls from "./WindowControls";
import { useWindowUI } from "./WindowUIContext";

type WindowProps = {
  title: string;
  children: React.ReactNode;
  footRight?: React.ReactNode;
};

export default function Window({ title, children, footRight }: WindowProps) {
  const router = useRouter();
  const { mode, setMode } = useWindowUI();

  if (mode === "minimized") return null;

  return (
    <section
      className="crt-window"
      style={mode === "full" ? { left: 0, top: 0, width: 998, height: 702 } : undefined}
      aria-label={title}
    >
      <div className="window-bar">
        <div className="window-title">
          <span>{title}</span>
          <WindowControls
            onMinimize={() => setMode("minimized")}
            onRestore={() => setMode(mode === "normal" ? "full" : "normal")}
            onClose={() => {
              setMode("normal");
              router.push("/");
            }}
            restoreLabel={mode === "normal" ? "Maximize to full screen" : "Restore down"}
            closeLabel={`Close ${title} and exit to desktop`}
          />
        </div>
        <nav className="window-crumbs" aria-label="Breadcrumb">
          <Link href="/" onClick={() => setMode("normal")}>
            Desktop
          </Link>
          <span className="crumb-sep" aria-hidden="true">&gt;</span>
          <span className="current">{title}</span>
        </nav>
      </div>

      <div className="window-scroll" data-lenis-prevent tabIndex={-1}>
        {children}
      </div>

      <div className="window-foot">
        <Link href="/" className="ghost-btn" style={{ padding: "2px 9px", fontSize: 15 }} onClick={() => setMode("normal")}>
          &lt; Desktop
        </Link>
        <div className="foot-right">{footRight ?? <span>Ready</span>}</div>
      </div>
    </section>
  );
}
