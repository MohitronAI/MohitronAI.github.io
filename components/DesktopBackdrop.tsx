import Link from "next/link";
import { desktopIcons, profile } from "@/lib/data";
import { DesktopGlyph } from "./PixelIcon";

export default function DesktopBackdrop() {
  return (
    <div className="desktop">
      <h1 className="sr-only">{profile.name} — {profile.role}</h1>
      <nav className="desktop-icons" aria-label="Desktop icons">
        {desktopIcons.map((item) => (
          <Link key={item.id} href={item.href} className="desktop-icon" aria-label={item.aria}>
            <DesktopGlyph id={item.id} />
            <span className="icon-label">{item.label}</span>
          </Link>
        ))}
      </nav>
      <p className="desktop-name" aria-hidden="true">
        {profile.name}
      </p>
      <p className="desktop-caption">Open an icon to see a page</p>
    </div>
  );
}
