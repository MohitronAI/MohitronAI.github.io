import Link from "next/link";
import Window from "@/components/Window";
import { services } from "@/lib/data";

export const metadata = { title: "Services — Mohit Nagarkar" };

export default function ServicesPage() {
  return (
    <Window title="Services" footRight={<span>Placeholder — pricing to be added</span>}>
      <h1 className="page-h1">Services</h1>
      <p className="page-lead">
        Four things I can help with, alone or together. Pricing and timelines are placeholders until
        details are finalised.
      </p>

      <div style={{ marginTop: 26 }}>
        {services.map((service) => (
          <section className="service-row" key={service.title}>
            <h3>{service.title}</h3>
            <div className="service-desc">
              <p className="body-copy" style={{ margin: 0 }}>
                {service.description}
              </p>
              <span className="service-price placeholder">{service.price}</span>
              <span className="body-copy placeholder">{service.duration}</span>
              <div>
                <Link href="/contact" className="amber-btn" style={{ fontSize: 17 }}>
                  {service.cta}
                </Link>
              </div>
            </div>
            <ul className="service-list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Window>
  );
}
