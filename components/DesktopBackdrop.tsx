import Link, { type LinkProps } from "next/link";
import { desktopIcons, profile } from "@/lib/data";
import { DesktopGlyph } from "./PixelIcon";
import DesktopTypewriter from "./DesktopTypewriter";

type DesktopBackdropProps = {
  minimizedHref?: string;
  onRestore: NonNullable<LinkProps["onNavigate"]>;
};

export default function DesktopBackdrop({ minimizedHref, onRestore }: DesktopBackdropProps) {
  return (
    <div className="desktop">
      <h1 className="sr-only">{profile.name} — AI/ML Engineer &amp; Backend Developer</h1>
      <nav className="desktop-icons" aria-label="Desktop icons">
        {desktopIcons.map((item) => {
          const isMinimized = item.href === minimizedHref;
          return (
            <Link
              key={item.id}
              href={item.href}
              className="desktop-icon"
              aria-label={isMinimized ? `Restore ${item.label} window (minimized)` : item.aria}
              onNavigate={isMinimized ? onRestore : undefined}
            >
              <DesktopGlyph id={item.id} />
              <span className="icon-label">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="desktop-intro" aria-label="Desktop introduction">
        <DesktopTypewriter />
      </div>
      <p className="desktop-name" aria-hidden="true">
        {profile.name}
      </p>
      <p className="desktop-caption">Open an icon to see a page</p>
    </div>
  );
}
