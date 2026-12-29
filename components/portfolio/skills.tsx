import {
  BrainCircuit,
  Braces,
  CloudCog,
  Database,
  PanelsTopLeft,
  Server,
  TestTubeDiagonal,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const skillCategories: {
  title: string;
  icon: LucideIcon;
  skills: string[];
}[] = [
  {
    title: "Programming Languages",
    icon: Braces,
    skills: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    skills: [
      "React.js",
      "Next.js",
      "Vue.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      "Spring Boot",
      "Spring Security",
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "JWT",
      "RBAC",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Database Design",
      "Transactions",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: CloudCog,
    skills: [
      "AWS EC2",
      "AWS RDS",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Nginx",
      "Linux",
    ],
  },
  {
    title: "Testing",
    icon: TestTubeDiagonal,
    skills: ["Vitest", "PyTest", "Postman", "Unit Testing", "API Testing"],
  },
  {
    title: "AI & LLM",
    icon: BrainCircuit,
    skills: [
      "Gemini API",
      "OpenAI API",
      "RAG",
      "ChromaDB",
      "Embeddings",
      "TensorFlow",
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "Jira",
      "Figma",
      "GitHub Copilot",
      "Cursor",
      "Claude Code",
      "ChatGPT",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-shell bg-card/30">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">04 / TOOLKIT</p>
          <h2 className="section-title">Technical skills</h2>
          <p className="section-intro">
            Tools and technologies used across full-stack development,
            deployment, testing, and applied AI.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-xl border border-border bg-background/80 p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center gap-3">
                <category.icon
                  aria-hidden="true"
                  className="h-5 w-5 text-primary"
                />
                <h3 className="font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="tech-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
