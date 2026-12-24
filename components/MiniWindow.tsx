"use client";

import { useRouter } from "next/navigation";
import { desktopIcons } from "@/lib/data";
import { DesktopGlyph } from "./PixelIcon";
import WindowControls from "./WindowControls";
import { useWindowUI } from "./WindowUIContext";

export default function MiniWindow({ title, iconId }: { title: string; iconId: string }) {
  const router = useRouter();
  const { setMode } = useWindowUI();
  const icon = desktopIcons.find((item) => item.id === iconId) ?? desktopIcons[0];

  return (
    <div className="crt-mini-window" role="group" aria-label={`${title} minimized`}>
      <DesktopGlyph id={icon.id} className="mini-glyph" />
      <span className="mini-title">{title}</span>
      <WindowControls
        compact
        onMinimize={() => setMode("full")}
        onRestore={() => setMode("normal")}
        onClose={() => {
          setMode("normal");
          router.push("/");
        }}
        restoreLabel="Restore window"
        closeLabel={`Close ${title}`}
      />
    </div>
  );
}
