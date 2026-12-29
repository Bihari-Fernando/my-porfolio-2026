"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  Folder,
  Github,
  Layers3,
  Play,
  Server,
  ShieldCheck,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  github?: string;
  live?: string;
  icon: LucideIcon;
  video?: string;
  image?: string;
};

const industrialProjects = [
  {
    title: "Enterprise Resource Planning (ERP) System",
    organization: "Sri Lanka Ports Authority · MPMA",
    year: "2026",
    icon: Layers3,
    modules: [
      "Course costing",
      "Course registration",
      "Batch management",
      "Lecturer administration",
    ],
    description:
      "Enterprise training administration workflows developed for course planning, registration, and operational management.",
    contributions: [
      "Developed and extended ERP modules for course costing, course registration, batch management, and lecturer administration.",
      "Implemented course costing and resource-person rate management.",
      "Built approval-based course registration and payment-eligibility workflows.",
      "Used MySQL transactions and row-level locking to prevent concurrent batch overbooking.",
      "Validated workflows with 35+ automated tests.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "SMTP",
      "Nginx",
      "Vitest",
    ],
  },
  {
    title: "MPMA OJT Management System",
    organization: "Sri Lanka Ports Authority · MPMA",
    year: "2026",
    icon: Workflow,
    modules: [
      "Placement coordination",
      "Interview scheduling",
      "Availability handling",
      "Email notifications",
    ],
    description:
      "A full-stack industrial training placement platform that coordinates students, companies, and interview schedules.",
    contributions: [
      "Contributed to a full-stack industrial training placement management platform.",
      "Developed automated interview scheduling based on student and company availability.",
      "Handled holidays and prevented interviewer double-booking.",
      "Integrated SMTP email notifications for interview invitations and rescheduling.",
      "Implemented JWT authentication and role-based access control.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "SMTP",
      "Nginx",
    ],
  },
];

const personalProjects: Project[] = [
  {
    title: "Restaurant Queue System",
    category: "Full-stack application",
    description:
      "A restaurant operations platform for table reservations, waitlists, and order progress, with secure APIs and automated delivery pipelines.",
    highlights: [
      "Table reservations, waitlist management, and order tracking.",
      "Secure REST APIs with Spring Security and JWT.",
      "Docker deployment with AWS EC2/RDS, Nginx, and GitHub Actions CI/CD.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "React.js",
      "Spring Security",
      "JWT",
      "MySQL",
      "Docker",
      "AWS EC2/RDS",
      "Nginx",
      "GitHub Actions",
    ],
    github: "https://github.com/Bihari-Fernando/restaurant",
    live: "https://my-restaurant.ddns.net",
    icon: Server,
  },
  {
    title: "CodeMind AI: Chat with Any Codebase",
    category: "Developer tooling · RAG",
    description:
      "A codebase question-answering tool that processes uploaded project archives and retrieves relevant context for AI responses.",
    highlights: [
      "RAG-based codebase question-answering.",
      "ZIP upload and codebase processing.",
      "Gemini embeddings with ChromaDB vector search.",
    ],
    technologies: ["Python", "Streamlit", "Gemini API", "ChromaDB"],
    github: "https://github.com/Bihari-Fernando/Codemind-AI",
    icon: Code2,
  },
  {
    title: "DeepShield: On-Device Deepfake Detection",
    category: "Mobile AI · Computer vision",
    description:
      "An image-based deepfake detection project focused on lightweight, on-device inference for mobile use.",
    highlights: [
      "Hybrid FFT and MobileNetV2 approach.",
      "INT8 quantisation for mobile deployment.",
      "Approximately 2.74 MB model size.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Python",
      "TensorFlow Lite",
      "MobileNetV2",
    ],
    github: "https://github.com/Bihari-Fernando/DeepShield_App",
    icon: ShieldCheck,
  },
];

const demoProjects: Project[] = [
  {
    title: "Focused-AI: Student Wellness Assistant",
    category: "AI-powered web application",
    description:
      "A student wellness assistant combining personalized guidance with tools for reflection and activity tracking.",
    highlights: [
      "AI-powered personalized recommendations and stress analysis.",
      "Mood tracking, chat history, and activity tracking.",
      "Secure JWT authentication and a responsive web experience.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "JWT",
    ],
    github: "https://github.com/Bihari-Fernando/focused-ai",
    icon: BrainCircuit,
    video: "/projects/focused-ai-demo.mp4",
    image: "/projects/focused_ai.png",
  },
  {
    title: "Varppu: Life Skill Development System",
    category: "Full-stack application",
    description:
      "A multi-role platform with a Flask backend, JWT authentication, and a responsive React frontend.",
    highlights: [
      "Admin, coordinator, facilitator, and user roles.",
      "Secure Flask API and responsive React interface.",
    ],
    technologies: ["Python", "Flask", "React", "MongoDB", "JWT", "PyTest"],
    github: "https://github.com/malshi-kavindya/counseling-project---NexusNova",
    icon: Workflow,
    video: "/projects/0403(2).mp4",
  },
  {
    title: "Shopique: E-Commerce Web Application",
    category: "E-commerce",
    description:
      "A full-stack clothing store with authentication, product filtering, cart management, and MySQL integration.",
    highlights: [
      "Product discovery, filtering, and cart management.",
      "Responsive React interface backed by Laravel and MySQL.",
    ],
    technologies: [
      "Laravel",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "MySQL",
      "JWT",
    ],
    github: "https://github.com/Bihari-Fernando/Shopique_Online_Clothing_Store",
    icon: Folder,
    video: "/projects/shopique.mp4",
  },
];

const additionalProjects: Project[] = [
  {
    title: "Remote CleanUpBot",
    category: "Linux automation",
    description:
      "An automation system for remotely cleaning logs, cache, and temporary files on Linux machines using SSH execution.",
    highlights: ["Remote cleanup through SSH.", "React and Flask application."],
    technologies: ["Python", "Flask", "React", "TypeScript", "Paramiko"],
    github: "https://github.com/th4ru/CleanUpBot",
    icon: Server,
  },
  {
    title: "Certificate Issuing System",
    category: "Web application",
    description:
      "An automated certificate issuing platform with secure storage and record management.",
    highlights: [
      "Automated certificate issuing.",
      "Centralized certificate record management.",
    ],
    technologies: ["PHP", "JavaScript", "MySQL"],
    github: "https://github.com/Bihari-Fernando/Certificate-Managment-System",
    icon: Database,
  },
  {
    title: "Taskly Mobile App",
    category: "Mobile application",
    description:
      "A mobile task manager for organizing tasks, subtasks, reminders, and schedules.",
    highlights: ["Subtasks and repeat tasks.", "Reminders and scheduling."],
    technologies: ["React Native", "JavaScript"],
    github: "https://github.com/Bihari-Fernando/Taskly_App",
    icon: Code2,
  },
  {
    title: "Lightweight Deepfake Detection",
    category: "Research project",
    description:
      "A lightweight CNN research project exploring deepfake image detection for low-resource devices.",
    highlights: [
      "Image-based deepfake detection.",
      "Model design focused on low-resource devices.",
    ],
    technologies: ["Python", "CNN", "Computer Vision", "PyTorch"],
    icon: BrainCircuit,
  },
];

function VideoLightbox({
  src,
  title,
  onClose,
}: {
  src: string;
  title: string;
  onClose: () => void;
}) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} demo`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 text-white/80 transition-colors hover:text-white"
        aria-label="Close video"
      >
        <X className="h-7 w-7" />
      </button>
      <div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <p className="mb-3 text-sm text-white/70">{title}</p>
        <video
          src={src}
          className="max-h-[82vh] w-full rounded-lg bg-black shadow-2xl"
          autoPlay
          controls
          playsInline
        />
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onPlay,
  compact = false,
}: {
  project: Project;
  onPlay: (project: Project) => void;
  compact?: boolean;
}) {
  const Icon = project.icon;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40">
      <div className="relative flex aspect-16/8 items-center justify-center overflow-hidden bg-secondary/60">
        {project.video ? (
          <>
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                sizes={compact ? "(max-width: 1024px) 100vw, 33vw" : "(max-width: 768px) 100vw, 50vw"}
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon aria-hidden="true" className="h-12 w-12 text-primary/50" />
              </div>
            )}
            <video
              src={project.video}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity hover:opacity-100"
              muted
              loop
              playsInline
              preload="metadata"
              onMouseEnter={(event) => {
                void event.currentTarget.play();
              }}
              onMouseLeave={(event) => {
                event.currentTarget.pause();
              }}
            />
            <button
              type="button"
              onClick={() => onPlay(project)}
              className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/35 focus-visible:bg-black/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              aria-label={`Play ${project.title} demo`}
            >
              <span className="flex items-center gap-2 rounded-full border border-white/30 bg-black/60 px-4 py-2 text-sm text-white">
                <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                Play demo
              </span>
            </button>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Icon aria-hidden="true" className="h-10 w-10 text-primary/70" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-xs uppercase tracking-wide text-primary">
          {project.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
        <ul className="mt-4 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-sm leading-6 text-muted-foreground"
            >
              <span aria-hidden="true" className="text-primary">
                ·
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="tech-chip">
              {technology}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-4 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
              Source
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              Live site
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null,
  );

  const openDemo = (project: Project) => {
    if (project.video) setLightbox({ src: project.video, title: project.title });
  };

  return (
    <section id="projects" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">03 / SELECTED WORK</p>
          <h2 className="section-title">Built for real workflows</h2>
          <p className="section-intro">
            Enterprise projects first, followed by personal and academic work.
            Industrial project visuals are illustrative, not internal screenshots.
          </p>
        </div>

        <div id="industrial-projects" className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-primary">INDUSTRY</p>
              <h3 className="mt-2 text-2xl font-semibold text-foreground">
                Enterprise projects
              </h3>
            </div>
            <span className="text-sm text-muted-foreground">
              Sri Lanka Ports Authority · MPMA
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {industrialProjects.map((project, index) => (
              <article
                key={project.title}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="border-b border-border bg-secondary/35 p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <project.icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.year} / 0{index + 1}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {project.modules.map((module, moduleIndex) => (
                      <div
                        key={module}
                        className="flex min-h-14 items-center gap-3 rounded-md border border-border/80 bg-background/70 px-3 py-2"
                      >
                        <span className="font-mono text-[10px] text-primary/80">
                          0{moduleIndex + 1}
                        </span>
                        <span className="text-xs text-muted-foreground sm:text-sm">
                          {module}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Illustrative overview · no internal screenshots
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="font-mono text-xs uppercase tracking-wide text-primary">
                    {project.organization}
                  </p>
                  <h4 className="mt-2 text-xl font-semibold text-foreground">
                    {project.title}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {project.contributions.map((contribution) => (
                      <li
                        key={contribution}
                        className="flex gap-3 text-sm leading-6 text-muted-foreground"
                      >
                        <span aria-hidden="true" className="text-primary">
                          —
                        </span>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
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

        <div className="mt-20">
          <div className="mb-6">
            <p className="font-mono text-xs text-primary">PERSONAL & ACADEMIC</p>
            <h3 className="mt-2 text-2xl font-semibold text-foreground">
              Project demos
            </h3>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {demoProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onPlay={openDemo}
                compact
              />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-6 text-xl font-semibold text-foreground">
            More personal & academic projects
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            {personalProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onPlay={openDemo}
              />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="mb-6 text-xl font-semibold text-foreground">
            Other selected work
          </h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {additionalProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onPlay={openDemo}
                compact
              />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <a
              href="https://github.com/Bihari-Fernando"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github aria-hidden="true" className="mr-2 h-4 w-4" />
              More on GitHub
            </a>
          </Button>
        </div>
      </div>

      {lightbox && (
        <VideoLightbox
          src={lightbox.src}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
