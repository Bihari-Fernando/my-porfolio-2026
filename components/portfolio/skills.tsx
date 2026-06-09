"use client"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "PHP",
      "SQL",
      "C++",
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Laravel",
      "Flask",
      "React Native",
      "Tailwind CSS",
      "Spring Boot",
      "Spring Security",
    ],
  },
  {
    title: "Databases",
    skills: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS EC2",
      "AWS RDS",
      "Azure",
      "Google Cloud Platform (GCP)",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "CI/CD Pipelines",
      "Linux Server Administration",
      "SSH",
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenAI API",
      "Gemini API",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Figma",
      "Linux",
      "Electron",
      "Paramiko",
      "JWT",
      "SSL/HTTPS (Let's Encrypt)",
    ],
  },
  {
    title: "Testing",
    skills: [
      "Unit Testing",
      "PyTest",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono">02.</span>
          <h2 className="text-3xl font-bold text-foreground">Skills & Expertise</h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-6 text-foreground">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary text-muted-foreground text-sm rounded-lg hover:bg-primary hover:text-primary-foreground transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}