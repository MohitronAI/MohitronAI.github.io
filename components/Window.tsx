"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import WindowControls from "./WindowControls";
import { useWindowUI } from "./WindowUIContext";

type WindowProps = {
  title: string;
  children: React.ReactNode;
  footRight?: React.ReactNode;
};

export default function Window({ title, children, footRight }: WindowProps) {
  const router = useRouter();
  const { size, minimized, toggleWindowSize, minimizeWindow } = useWindowUI();
  const windowRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const savedScrollTop = useRef<number | null>(null);
  const wasMinimized = useRef(minimized);
  const maximized = size === "maximized";

  useLayoutEffect(() => {
    if (!minimized && scrollRef.current && savedScrollTop.current !== null) {
      scrollRef.current.scrollTop = savedScrollTop.current;
      savedScrollTop.current = null;
    }
    if (!minimized && wasMinimized.current) {
      windowRef.current?.focus({ preventScroll: true });
    }
    wasMinimized.current = minimized;
  }, [size, minimized]);

  return (
    <section
      className={`crt-window${maximized ? " crt-window-full" : ""}`}
      aria-label={title}
      ref={windowRef}
      tabIndex={-1}
      hidden={minimized}
      inert={minimized}
    >
      <div className="window-bar">
        <div className="window-title">
          <span>{title}</span>
          <WindowControls
            onMinimize={() => {
              savedScrollTop.current = scrollRef.current?.scrollTop ?? null;
              minimizeWindow();
            }}
            onToggleSize={() => {
              savedScrollTop.current = scrollRef.current?.scrollTop ?? null;
              toggleWindowSize();
            }}
            onClose={() => router.push("/")}
            maximized={maximized}
            closeLabel={`Close ${title} and exit to desktop`}
          />
        </div>
        <nav className="window-crumbs" aria-label="Breadcrumb">
          <Link href="/">
            Desktop
          </Link>
          <span className="crumb-sep" aria-hidden="true">&gt;</span>
          <span className="current">{title}</span>
        </nav>
      </div>

      <div className="window-scroll" ref={scrollRef} data-lenis-prevent tabIndex={-1}>
        {children}
      </div>

      <div className="window-foot">
        <Link href="/" className="ghost-btn" style={{ padding: "2px 9px", fontSize: 15 }}>
          &lt; Desktop
        </Link>
        <div className="foot-right">{footRight ?? <span>Ready</span>}</div>
      </div>
    </section>
  );
}
