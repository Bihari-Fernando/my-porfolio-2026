import { BriefcaseBusiness, Users } from "lucide-react";

const experiences = [
  {
    organization: "Sri Lanka Ports Authority (MPMA)",
    role: "Software Engineer Intern",
    period: "Jul 2026 — Jan 2027",
    type: "Industry",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Develop and maintain enterprise full-stack applications using React, Node.js, Express.js, and MySQL.",
      "Build ERP modules for course costing, course registration, batch management, and lecturer administration.",
      "Implement REST APIs, transactional database workflows, and automated tests.",
      "Deploy and maintain applications on Linux servers using Nginx; support production releases, server configuration, and issue resolution.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST APIs",
      "Linux",
      "Nginx",
    ],
  },
  {
    organization: "Deviitor (Pvt) Ltd",
    role: "Trainee Software Developer",
    period: "Nov 2024 — Apr 2025",
    type: "Industry",
    icon: BriefcaseBusiness,
    responsibilities: [
      "Developed and maintained backend REST APIs using Laravel.",
      "Worked on Electron-based desktop applications.",
      "Diagnosed and resolved application issues through systematic debugging and log analysis.",
      "Collaborated with senior developers in an Agile development environment.",
    ],
    technologies: ["Laravel", "PHP", "Electron", "JavaScript", "MySQL", "Git"],
  },
  {
    organization: "IEEE Computer Society, University of Jaffna",
    role: "Secretary & Webmaster",
    period: "2025 — 2026",
    type: "Leadership",
    icon: Users,
    responsibilities: [
      "Led 8+ technical workshops involving cross-functional teams, reaching 100+ participants.",
      "Managed and maintained the IEEE Computer Society chapter website.",
    ],
    technologies: ["Technical Workshops", "Web Development", "Leadership"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-shell bg-card/30">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">02 / EXPERIENCE</p>
          <h2 className="section-title">Work that ships</h2>
          <p className="section-intro">
            Industry experience across enterprise applications, backend
            development, and production support.
          </p>
        </div>

        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[1.1rem] before:top-8 before:w-px before:bg-border md:before:left-[10.3rem]">
          {experiences.map((experience) => (
            <article
              key={`${experience.organization}-${experience.role}`}
              className="relative grid gap-4 rounded-xl border border-border bg-background/80 p-5 pl-14 sm:p-6 sm:pl-14 md:grid-cols-[9rem_1fr] md:gap-8 md:pl-6"
            >
              <div className="absolute left-[0.4rem] top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-primary/50 bg-background text-primary md:left-[9.55rem]">
                <experience.icon aria-hidden="true" className="h-3 w-3" />
              </div>

              <div className="md:pr-4">
                <p className="font-mono text-xs text-primary">
                  {experience.type.toUpperCase()}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {experience.period}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {experience.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {experience.organization}
                </p>
                <ul className="mt-4 space-y-2">
                  {experience.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex gap-3 text-sm leading-6 text-muted-foreground"
                    >
                      <span aria-hidden="true" className="text-primary">
                        —
                      </span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span key={technology} className="tech-chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
