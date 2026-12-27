import Window from "@/components/Window";
import { services } from "@/lib/data";

export const metadata = { title: "Services — Mohit Nagarkar" };

export default function ServicesPage() {
  return (
    <Window title="Services" footRight={<span>AI / ML · Backend · Web</span>}>
      <h1 className="page-h1">Services</h1>
      <p className="page-lead">
        AI/ML Engineer &amp; Backend Developer. I build practical AI-powered applications, backend systems and
        the interfaces that connect them.
      </p>

      <div className="service-directory">
        {services.map((service) => (
          <section className="service-entry" key={service.number}>
            <div className="service-entry-head">
              <span className="service-num" aria-hidden="true">
                {service.number}
              </span>
              <h2 className="service-title">{service.title}</h2>
            </div>
            <p className="service-copy">{service.description}</p>
            <ul className="service-caps">
              {service.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
            {service.technologies && (
              <div className="service-tech">
                <span className="service-tech-label">Tech</span>
                {service.technologies.map((tech) => (
                  <span className="service-tech-chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </Window>
  );
}
