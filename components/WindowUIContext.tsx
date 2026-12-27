"use client";

import { createContext, useContext } from "react";
import type { Project } from "@/lib/data";

export type WindowSize = "normal" | "maximized";

export type ProjectDetailWindowState = {
  project: Project;
  size: WindowSize;
  minimized: boolean;
};

export type WindowUI = {
  size: WindowSize;
  minimized: boolean;
  toggleWindowSize: () => void;
  minimizeWindow: () => void;
  projectDetail: ProjectDetailWindowState | null;
  openProjectDetail: (project: Project, trigger?: HTMLElement | null) => void;
  closeProjectDetail: () => void;
  toggleProjectDetailSize: () => void;
  minimizeProjectDetail: () => void;
  restoreProjectDetail: () => void;
  powerOff: () => void;
  wake: () => void;
  zoom: number;
  setZoom: (v: number) => void;
  brightness: number;
  setBrightness: (v: number) => void;
  contrast: number;
  setContrast: (v: number) => void;
};

export const WindowUIContext = createContext<WindowUI | null>(null);

export function useWindowUI(): WindowUI {
  const ctx = useContext(WindowUIContext);
  if (!ctx) throw new Error("useWindowUI must be used inside CRTShell");
  return ctx;
}
