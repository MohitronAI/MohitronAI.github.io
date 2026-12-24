"use client";

import { createContext, useContext } from "react";

export type WindowMode = "normal" | "minimized" | "full";

export type WindowUI = {
  mode: WindowMode;
  setMode: (m: WindowMode) => void;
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
