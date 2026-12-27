"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { desktopIcons, profile, type Project } from "@/lib/data";
import DesktopBackdrop from "./DesktopBackdrop";
import { DesktopGlyph } from "./PixelIcon";
import ProjectDetailWindow from "./ProjectDetailWindow";
import {
  type ProjectDetailWindowState,
  type WindowSize,
  WindowUIContext,
} from "./WindowUIContext";

const zoomSteps = [0.82, 1, 1.24, 1.48];
const STAGE_WIDTH = 1094;
const STAGE_HEIGHT = 868;

const pageTitles: Record<string, string> = {
  "/": "Desktop",
  "/work": "Work",
  "/about": "About me",
  "/services": "Services",
  "/journal": "Journal",
  "/contact": "Contact",
  "/cv": "CV",
};

function blip(on: boolean) {
  if (!on) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
    osc.onended = () => void ctx.close();
  } catch {
    // Audio is optional; ignore unsupported contexts.
  }
}

export default function CRTShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const taskbarPath = pathname.replace(/\/$/, "") || "/";
  const [viewport, setViewport] = useState({ w: 1280, h: 800, baseScale: 1 });
  const [zoom, setZoom] = useState(1);
  const [power, setPower] = useState(true);
  const [booted, setBooted] = useState(false);
  const isAwake = power && booted;
  const [flash, setFlash] = useState(false);
  const [sound, setSound] = useState(false);
  const [clock, setClock] = useState("--:--");
  const [windowState, setWindowState] = useState<{ pathname: string; size: WindowSize; minimized: boolean }>({
    pathname: taskbarPath,
    size: "normal",
    minimized: false,
  });
  const [projectDetail, setProjectDetail] = useState<ProjectDetailWindowState | null>(null);
  const [brightness, setBrightness] = useState(1);
  const [contrast, setContrast] = useState(1);
  const [environment, setEnvironment] = useState<"day" | "night">("day");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const wakeButtonRef = useRef<HTMLButtonElement>(null);
  const wakeStarted = useRef(false);
  const wakeKey = useRef<string | null>(null);
  const focusMainOnWake = useRef(false);
  const previousPathname = useRef(pathname);
  const currentShortcutRef = useRef<HTMLAnchorElement>(null);
  const projectReturnFocusRef = useRef<HTMLElement | null>(null);
  const workScrollTopRef = useRef<number>(0);
  const projectRestoreRef = useRef<HTMLButtonElement>(null);

  // A different route starts a new window before rendering its content.
  if (windowState.pathname !== taskbarPath) {
    setWindowState({ pathname: taskbarPath, size: "normal", minimized: false });
  }

  // Project details are children of Work; leaving Work closes any open detail.
  useEffect(() => {
    if (taskbarPath !== "/work" && projectDetail) setProjectDetail(null);
  }, [taskbarPath, projectDetail]);

  useLayoutEffect(() => {
    try {
      const saved = window.localStorage.getItem("mohit-environment");
      if (saved === "day" || saved === "night") setEnvironment(saved);
    } catch {
      // Storage is optional.
    }
  }, []);

  useEffect(() => {
    const night = new Image();
    night.src = "/workspace-bg-night.png";
  }, []);

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setViewport({
        w,
        h,
        baseScale: Math.min((w * 0.56) / STAGE_WIDTH, (h * 0.79) / STAGE_HEIGHT),
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
      );
    };
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname]);

  const startWake = useCallback((automatic: boolean) => {
    if (wakeStarted.current) return;
    wakeStarted.current = true;

    const activeElement = document.activeElement;
    const coverHadFocus = coverRef.current?.contains(activeElement) ?? false;
    if (coverHadFocus && activeElement instanceof HTMLElement) activeElement.blur();
    focusMainOnWake.current = !automatic || coverHadFocus;

    setBooted(true);
    if (automatic) return;

    setPower(true);
    setFlash(true);
    blip(sound);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFlash(false), 480);
  }, [sound]);

  const wake = useCallback(() => startWake(false), [startWake]);

  const powerOff = useCallback(() => {
    wakeStarted.current = false;
    setPower(false);
    setBooted(false);
  }, []);

  useLayoutEffect(() => {
    if (!power) {
      wakeButtonRef.current?.focus({ preventScroll: true });
    } else if (isAwake && focusMainOnWake.current) {
      focusMainOnWake.current = false;
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [power, isAwake]);

  // Auto-wake shortly after load, like the reference CRT intro.
  useEffect(() => {
    if (!power || isAwake) return;
    const id = setTimeout(() => startWake(true), 700);
    return () => clearTimeout(id);
  }, [power, isAwake, startWake]);

  useEffect(() => {
    const cancelKey = (event: KeyboardEvent) => {
      event.preventDefault();
      event.stopPropagation();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.code || event.key;
      if (wakeKey.current === key) {
        if (event.repeat) {
          cancelKey(event);
          return;
        }
        wakeKey.current = null;
      }
      if (wakeStarted.current || (event.key.length !== 1 && event.key !== "Enter")) return;

      // Repeats must not activate the newly focused wake button after power-off.
      if (event.repeat) {
        cancelKey(event);
        return;
      }
      if (
        (event.key === "Enter" || event.key === " ") &&
        event.target instanceof Element &&
        event.target.closest("button, a[href], input") &&
        !(event.key === "Enter" && event.target.closest(".wake-key, .crt-power"))
      ) return;

      wakeKey.current = key;
      cancelKey(event);
      wake();
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (wakeKey.current !== (event.code || event.key)) return;
      wakeKey.current = null;
      if (!event.ctrlKey && !event.metaKey && !event.altKey) cancelKey(event);
    };

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onKeyUp, true);
    };
  }, [wake]);

  const togglePower = () => {
    if (isAwake) powerOff();
    else wake();
  };

  const toggleEnvironment = () => {
    setEnvironment((current) => {
      const next = current === "day" ? "night" : "day";
      try {
        window.localStorage.setItem("mohit-environment", next);
      } catch {
        // Storage is optional.
      }
      return next;
    });
  };

  const screenMidY = 40 + 702 / 2;
  const screenWidth = 998;
  const screenHeight = 702;
  const originX = viewport.w / 2;
  const originY = viewport.h * 0.14 + viewport.baseScale * screenMidY;
  const minScale = Math.max(0.2, viewport.baseScale * zoomSteps[0]);

  // At maximum zoom, fit the complete usable CRT screen inside the viewport.
  // This is a projected-bounds clamp, not a change to the four existing zoom multipliers.
  const screenMargin = 18;
  const projectedScreenWidthLimit = Math.max(1, viewport.w - screenMargin * 2);
  const projectedScreenHeightLimit = Math.max(1, viewport.h - screenMargin * 2);
  const viewportSafeMaxScale = Math.min(
    projectedScreenWidthLimit / screenWidth,
    projectedScreenHeightLimit / screenHeight
  );
  const maximumZoomScale = viewportSafeMaxScale;
  const requestedSceneScale = viewport.baseScale * zoomSteps[zoom];
  const sceneScale = zoom === zoomSteps.length - 1
    ? Math.max(0.2, Math.min(requestedSceneScale, maximumZoomScale))
    : Math.max(0.2, requestedSceneScale);
  // Scene box is oversized around the screen center so its background always covers the viewport.
  const sceneWidth = (viewport.w / minScale) * 1.01;
  const sceneHeight = ((2 * Math.max(originY, viewport.h - originY)) / minScale) * 1.01;
  const backgroundScale = Math.max(sceneWidth / 1672, sceneHeight / 941);
  const backgroundLeft = (sceneWidth - 1672 * backgroundScale) / 2;
  const backgroundTop = (sceneHeight - 941 * backgroundScale) / 2;
  const lampVisibleWidth = 198;
  const lampVisibleHeight = 158;
  const lampVisibleX = 7;
  const lampVisibleY = 267;
  const sceneLampLeft = backgroundLeft + lampVisibleX * backgroundScale;
  const sceneLampTop = backgroundTop + lampVisibleY * backgroundScale;
  const lampRenderedLeft = sceneLampLeft - sceneWidth / 2;
  const lampRenderedTop = sceneLampTop - sceneHeight / 2;
  const lampCenterViewportX = viewport.w / 2 + lampRenderedLeft * sceneScale;
  const lampCenterViewportY = viewport.h / 2 + lampRenderedTop * sceneScale;
  const lampHalfWidth = (lampVisibleWidth * backgroundScale * sceneScale) / 2;
  const lampHalfHeight = (lampVisibleHeight * backgroundScale * sceneScale) / 2;
  const lampVisible = lampCenterViewportX + lampHalfWidth >= 0
    && lampCenterViewportX - lampHalfWidth <= viewport.w
    && lampCenterViewportY + lampHalfHeight >= 0
    && lampCenterViewportY - lampHalfHeight <= viewport.h;
  const standAssetWidth = 806.99;
  const standAssetHeight = standAssetWidth * (724 / 2172);
  const standVisibleBottomSourceY = 639;
  const standTopOffset = -75.96;
  const standVisibleBottomOffset = standTopOffset + standAssetHeight * (standVisibleBottomSourceY / 724);
  const sceneStyle = {
    "--scene-scale": sceneScale,
    "--scene-left": `${originX - sceneWidth / 2}px`,
    "--scene-top": `${originY - sceneHeight / 2}px`,
    "--scene-w": `${sceneWidth}px`,
    "--scene-h": `${sceneHeight}px`,
    "--stage-left": `${sceneWidth / 2 - STAGE_WIDTH / 2}px`,
    "--stage-top": `${sceneHeight / 2 - screenMidY}px`,
    "--lamp-left": `${sceneLampLeft}px`,
    "--lamp-top": `${sceneLampTop}px`,
    "--lamp-width": `${lampVisibleWidth * backgroundScale}px`,
    "--lamp-height": `${lampVisibleHeight * backgroundScale}px`,
    "--stand-visible-bottom": `${standVisibleBottomOffset}px`,
  } as React.CSSProperties;
  const { size, minimized } = windowState;
  const taskbarTitle = pageTitles[taskbarPath] ?? (taskbarPath.startsWith("/journal/") ? "Journal" : "Desktop");
  const restoreMinimizedWindow: NonNullable<LinkProps["onNavigate"]> = (event) => {
    event.preventDefault();
    setWindowState((current) => ({ ...current, minimized: false }));
  };
  const openProjectDetail = (project: Project, trigger?: HTMLElement | null) => {
    projectReturnFocusRef.current = trigger ?? null;
    const workScroll = document.querySelector('.crt-window[aria-label="Work"] .window-scroll');
    if (workScroll) {
      workScrollTopRef.current = workScroll.scrollTop;
    }
    setProjectDetail({ project, size: "normal", minimized: false });
  };
  const closeProjectDetail = () => {
    const target = projectReturnFocusRef.current;
    projectReturnFocusRef.current = null;
    setProjectDetail(null);
    window.setTimeout(() => {
      const workScroll = document.querySelector('.crt-window[aria-label="Work"] .window-scroll');
      if (workScroll) {
        workScroll.scrollTop = workScrollTopRef.current;
      }
      if (target && document.contains(target)) {
        target.focus({ preventScroll: true });
      }
    }, 0);
  };
  const toggleProjectDetailSize = () => setProjectDetail((current) => (
    current ? { ...current, size: current.size === "normal" ? "maximized" : "normal" } : current
  ));
  const minimizeProjectDetail = () => {
    setProjectDetail((current) => (current ? { ...current, minimized: true } : current));
    window.setTimeout(() => {
      projectRestoreRef.current?.focus({ preventScroll: true });
    }, 40);
  };
  const restoreProjectDetail = () => setProjectDetail((current) => (
    current ? { ...current, minimized: false } : current
  ));
  const detailBlocksWork = Boolean(projectDetail && !projectDetail.minimized);

  const ui = {
    size,
    minimized,
    toggleWindowSize: () => setWindowState((current) => ({
      ...current,
      size: current.size === "normal" ? "maximized" : "normal",
    })),
    minimizeWindow: () => {
      currentShortcutRef.current?.focus({ preventScroll: true });
      setWindowState((current) => ({ ...current, minimized: true }));
    },
    projectDetail,
    openProjectDetail,
    closeProjectDetail,
    toggleProjectDetailSize,
    minimizeProjectDetail,
    restoreProjectDetail,
    powerOff,
    wake,
    zoom,
    setZoom,
    brightness,
    setBrightness,
    contrast,
    setContrast,
  };

  return (
    <WindowUIContext.Provider value={ui}>
      <div className="crt-viewport">
        <div className="crt-scene" data-environment={environment} style={sceneStyle}>
          <div className="crt-environment" aria-hidden="true">
            <div className="crt-environment-layer crt-environment-day" />
            <div className="crt-environment-layer crt-environment-night" />
          </div>
          <button
            className="crt-lamp-hotspot"
            type="button"
            aria-label={environment === "day" ? "Switch to night mode" : "Switch to day mode"}
            aria-pressed={environment === "night"}
            data-tooltip={environment === "day" ? "Switch to night mode" : "Switch to day mode"}
            onClick={toggleEnvironment}
            disabled={!lampVisible}
          />
          {/* Desk contact shadow / stand (behind chassis, part of unified scene) */}
          <div className="crt-stand" aria-hidden="true">
            <div className="crt-stand-shadow" />
            <div className="crt-stand-underside" />
            <img className="crt-stand-asset" src="/crt-stand.png" alt="" width={2172} height={724} draggable={false} />
          </div>
          <div className="crt-stage">
          {/* Matte beige molded CRT enclosure */}
          <div className="crt-casing-grain" aria-hidden="true" />
          <div className="crt-bezel-recess" aria-hidden="true" />
          <div className="crt-brand" aria-hidden="true">MOHIT-PC</div>

          <div
            className="crt-screen"
            style={
              {
                "--crt-bright": brightness,
                "--crt-contrast": contrast,
              } as React.CSSProperties
            }
          >
            <div className="crt-content" inert={!isAwake}>
              <main id="main" className="crt-main" ref={mainRef} tabIndex={-1}>
                <div className="crt-desktop-layer">
                  <DesktopBackdrop
                    minimizedHref={minimized ? taskbarPath : undefined}
                    onRestore={restoreMinimizedWindow}
                  />
                </div>
                <div inert={detailBlocksWork}>{children}</div>
                <ProjectDetailWindow />
              </main>
            </div>

            <div className="crt-overlay crt-breath" aria-hidden="true" />
            <div className="crt-overlay crt-scanlines" aria-hidden="true" />
            <div className="crt-overlay crt-vignette" aria-hidden="true" />
            <div className="crt-glass-glare" aria-hidden="true" />

            {isAwake && (
              <div className="crt-taskbar">
                <nav className="taskbar-apps" aria-label="Application shortcuts">
                  {desktopIcons.map((item) => {
                    const isCurrent = taskbarPath === item.href
                      || (item.href === "/journal" && taskbarPath.startsWith("/journal/"));
                    const isMinApp = isCurrent && minimized;
                    return (
                      <Link
                        key={item.id}
                        ref={isCurrent ? currentShortcutRef : undefined}
                        href={item.href}
                        className={`taskbar-app${isMinApp ? " minimized" : ""}`}
                        aria-label={isMinApp ? `Restore ${item.label} window (minimized)` : item.aria}
                        aria-current={isCurrent ? "page" : undefined}
                        title={isMinApp ? `Restore ${item.label}` : item.label}
                        onNavigate={isMinApp ? restoreMinimizedWindow : undefined}
                      >
                        <DesktopGlyph id={item.id} />
                      </Link>
                    );
                  })}
                </nav>
                <div className="taskbar-status-group">
                  <span className="taskbar-now">
                    {taskbarPath === "/"
                      ? `Now: ${profile.role}`
                      : projectDetail?.minimized
                      ? `Minimized: ${projectDetail.project.title}`
                      : minimized
                      ? `Minimized: ${taskbarTitle}`
                      : projectDetail
                      ? `Now: ${taskbarTitle} / ${projectDetail.project.title}`
                      : `Now: ${taskbarTitle}`}
                  </span>
                  {projectDetail?.minimized && (
                    <button
                      type="button"
                      className="taskbar-detail-restore"
                      ref={projectRestoreRef}
                      aria-label={`Restore ${projectDetail.project.title} window (minimized)`}
                      title={`Restore ${projectDetail.project.title}`}
                      onClick={restoreProjectDetail}
                    >
                      Restore {projectDetail.project.title}
                    </button>
                  )}
                  <span className="taskbar-status">{profile.booking}</span>
                </div>
                <div className="taskbar-controls">
                  <button
                    type="button"
                    className="taskbar-sound"
                    aria-label={sound ? "Turn the sound off" : "Turn the sound on"}
                    aria-pressed={sound}
                    onClick={() => setSound((s) => !s)}
                    title={sound ? "Sound on" : "Sound off"}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" shapeRendering="crispEdges" aria-hidden="true">
                      <g fill="currentColor">
                        <rect x="2" y="6" width="3" height="4" />
                        <rect x="5" y="5" width="2" height="6" />
                        {sound ? (
                          <>
                            <rect x="9" y="4" width="1" height="2" />
                            <rect x="11" y="3" width="1" height="1" />
                            <rect x="11" y="6" width="1" height="4" />
                            <rect x="11" y="12" width="1" height="1" />
                            <rect x="9" y="10" width="1" height="2" />
                          </>
                        ) : (
                          <>
                            <rect x="9" y="5" width="1" height="1" />
                            <rect x="11" y="7" width="1" height="1" />
                            <rect x="13" y="9" width="1" height="1" />
                            <rect x="9" y="10" width="1" height="1" />
                            <rect x="11" y="8" width="1" height="1" />
                            <rect x="13" y="6" width="1" height="1" />
                          </>
                        )}
                      </g>
                    </svg>
                  </button>
                  <span className="taskbar-clock" aria-label={`Time ${clock}`}>
                    {clock}
                  </span>
                </div>
              </div>
            )}

            {flash && <div className="crt-flash" aria-hidden="true" />}
            <div
              ref={coverRef}
              className={`crt-cover${isAwake ? " off" : ""}`}
              inert={isAwake}
            >
              <div className="wake-hint">
                <span>Press any key or the power button</span>
                <button type="button" className="wake-key" ref={wakeButtonRef} onClick={wake}>
                  Power on
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-right control deck */}
          <div className="crt-control-deck">
            <div className="crt-dials">
              <label className="crt-dial">
                <span>BRIGHT</span>
                <input
                  type="range"
                  min="0.75"
                  max="1.3"
                  step="0.05"
                  value={brightness}
                  aria-label="Screen brightness"
                  onChange={(e) => setBrightness(Number(e.target.value))}
                />
              </label>
              <label className="crt-dial">
                <span>CONTRAST</span>
                <input
                  type="range"
                  min="0.8"
                  max="1.25"
                  step="0.05"
                  value={contrast}
                  aria-label="Screen contrast"
                  onChange={(e) => setContrast(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="crt-power-panel">
              <button
                type="button"
                className="crt-power"
                aria-label="Screen power"
                aria-pressed={power}
                onClick={togglePower}
                title="Screen power"
              >
                ⏻
              </button>
              <div className={`crt-led${power ? "" : " off"}`} aria-hidden="true" />
              <span className="crt-label">POWER</span>
            </div>
          </div>
          </div>
        </div>

        {/* Fixed viewport zoom controls */}
        <div className="crt-zoom-panel" aria-label="Screen zoom">
          <div className="crt-zoom">
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoom >= zoomSteps.length - 1}
              onClick={() => setZoom((z) => Math.min(z + 1, zoomSteps.length - 1))}
            >
              <svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M12.6 12.6 17 17" />
                <path d="M8.5 6v5M6 8.5h5" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom <= 0}
              onClick={() => setZoom((z) => Math.max(z - 1, 0))}
            >
              <svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M12.6 12.6 17 17" />
                <path d="M6 8.5h5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </WindowUIContext.Provider>
  );
}
