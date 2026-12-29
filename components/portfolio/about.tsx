import { Braces, Database, Server, Workflow } from "lucide-react";

const highlights = [
  {
    icon: Braces,
    title: "Full-stack delivery",
    description:
      "Building end-to-end applications with React, Node.js, Express.js, and modern frontend tooling.",
  },
  {
    icon: Server,
    title: "Backend engineering",
    description:
      "Designing REST APIs, authentication, business workflows, and production-ready services.",
  },
  {
    icon: Database,
    title: "Data & transactions",
    description:
      "Working with relational and NoSQL databases, schema design, and transactional workflows.",
  },
  {
    icon: Workflow,
    title: "Production systems",
    description:
      "Testing and deploying applications on Linux servers, with Nginx and CI/CD tooling.",
  },
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">01 / ABOUT</p>
          <h2 className="section-title">Engineering useful software</h2>
          <p className="section-intro">
            A practical, end-to-end approach to designing, building, and
            operating web applications.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              I am pursuing a B.Sc. (Hons) in Computer Science at the University
              of Jaffna. Through hands-on industry experience, I have
              contributed to enterprise applications and operational workflows
              used in a real organizational environment.
            </p>
            <p>
              My work spans full-stack development, backend engineering,
              database design, REST API development, automated testing, and
              deployment. I have built with React, Node.js, Express.js, MySQL,
              Laravel, and Java/Spring Boot, and have supported releases and
              application maintenance on Linux servers.
            </p>
            <p>
              I am interested in scalable software systems and the engineering
              decisions behind reliable products: clear APIs, safe data
              workflows, thoughtful testing, and maintainable code.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/40"
              >
                <item.icon
                  aria-hidden="true"
                  className="mb-5 h-5 w-5 text-primary"
                />
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
