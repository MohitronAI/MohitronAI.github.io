import ContactForm from "@/components/ContactForm";
import Window from "@/components/Window";
import { profile } from "@/lib/data";

export const metadata = { title: "Contact — Mohit Nagarkar" };

export default function ContactPage() {
  return (
    <Window title="New message" footRight={<span>{profile.replies}</span>}>
      <h1 className="page-h1" style={{ fontSize: 72 }}>
        Contact
      </h1>
      <div className="contact-grid">
        <ContactForm />
        <aside className="contact-side">
          <div>
            <h3>Write to</h3>
            <a href={`mailto:${profile.email}`} style={{ textDecoration: "underline" }}>
              {profile.email}
            </a>
          </div>
          <div>
            <h3>Studio</h3>
            <p className="body-copy" style={{ margin: 0 }}>
              {profile.location}
            </p>
          </div>
          <div>
            <h3>Booking</h3>
            <p className="body-copy placeholder" style={{ margin: 0 }}>
              {profile.booking}
            </p>
          </div>
          <div>
            <h3>Elsewhere</h3>
            <div style={{ display: "grid", gap: 8 }}>
              <a href={profile.github} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
                LinkedIn
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Window>
  );
}
