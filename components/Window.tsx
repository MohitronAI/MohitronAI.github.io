"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import WindowControls from "./WindowControls";
import { useWindowUI, type WindowSize } from "./WindowUIContext";

type WindowProps = {
  title: string;
  children: React.ReactNode;
  footRight?: React.ReactNode;
  parentLabel?: string;
  footLeft?: React.ReactNode;
  initialFocus?: boolean;
  className?: string;
  size?: WindowSize;
  minimized?: boolean;
  onMinimize?: () => void;
  onToggleSize?: () => void;
  onClose?: () => void;
  closeLabel?: string;
};

export default function Window({
  title,
  children,
  footRight,
  parentLabel,
  footLeft,
  initialFocus = false,
  className,
  size: sizeOverride,
  minimized: minimizedOverride,
  onMinimize,
  onToggleSize,
  onClose,
  closeLabel,
}: WindowProps) {
  const router = useRouter();
  const ui = useWindowUI();
  const size = sizeOverride ?? ui.size;
  const minimized = minimizedOverride ?? ui.minimized;
  const windowRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const savedScrollTop = useRef<number | null>(null);
  const wasMinimized = useRef(minimized);
  const maximized = size === "maximized";

  useLayoutEffect(() => {
    if (initialFocus) windowRef.current?.focus({ preventScroll: true });
    // Runs only when this window mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const handleMinimize = () => {
    savedScrollTop.current = scrollRef.current?.scrollTop ?? null;
    (onMinimize ?? ui.minimizeWindow)();
  };
  const handleToggleSize = () => {
    savedScrollTop.current = scrollRef.current?.scrollTop ?? null;
    (onToggleSize ?? ui.toggleWindowSize)();
  };
  const handleClose = onClose ?? (() => router.push("/"));

  return (
    <section
      className={`crt-window${maximized ? " crt-window-full" : ""}${className ? ` ${className}` : ""}`}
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
            onMinimize={handleMinimize}
            onToggleSize={handleToggleSize}
            onClose={handleClose}
            maximized={maximized}
            closeLabel={closeLabel ?? `Close ${title} and exit to desktop`}
          />
        </div>
        <nav className="window-crumbs" aria-label="Breadcrumb">
          {parentLabel ? (
            <span>{parentLabel}</span>
          ) : (
            <Link href="/">Desktop</Link>
          )}
          <span className="crumb-sep" aria-hidden="true">&gt;</span>
          <span className="current">{title}</span>
        </nav>
      </div>

      <div className="window-scroll" ref={scrollRef} data-lenis-prevent tabIndex={-1}>
        {children}
      </div>

      <div className="window-foot">
        {footLeft ?? (
          <Link href="/" className="ghost-btn" style={{ padding: "2px 9px", fontSize: 15 }}>
            &lt; Desktop
          </Link>
        )}
        <div className="foot-right">{footRight ?? <span>Ready</span>}</div>
      </div>
    </section>
  );
}
