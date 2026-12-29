"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CVDownloadButton } from "@/components/portfolio/cv-download-button";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden px-4 pb-12 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <div className="space-y-5">
            <p className="font-mono text-sm tracking-wide text-primary">
              ENGINEERING ENTERPRISE SOFTWARE
            </p>
            <div>
              <h1 className="text-balance text-5xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Bihari
                <br />
                Fernando<span className="text-primary">.</span>
              </h1>
              <h2 className="mt-5 text-xl font-semibold text-foreground sm:text-2xl">
                Full Stack Software Engineer
              </h2>
              <p className="mt-2 text-base font-medium text-muted-foreground sm:text-lg">
                Java <span className="text-primary">·</span> Spring Boot{" "}
                <span className="text-primary">·</span> React{" "}
                <span className="text-primary">·</span> Node.js
              </p>
            </div>
          </div>

          <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            I build and maintain enterprise web applications, ERP workflows, and
            secure REST APIs. My experience spans full-stack development,
            transactional database workflows, automated testing, and Linux
            production deployments.
          </p>

          <div className="flex flex-wrap gap-3">
            <CVDownloadButton size="lg" />
            <Button variant="outline" size="lg" asChild>
              <Link href="#projects">View Projects</Link>
            </Button>
          </div>

          <div className="flex items-center gap-5 pt-1">
            <a
              href="https://github.com/Bihari-Fernando"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="GitHub profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/bihari-fernando-567973262"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:biharifernando00@gmail.com"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Email Bihari Fernando"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center lg:max-w-none">
          <div className="absolute inset-[4%] rounded-full bg-primary/5" />
          <div className="absolute inset-[9%] rounded-full border border-primary/15" />
          <div className="absolute inset-[14%] rounded-full border border-border" />
          <div className="relative aspect-square w-[min(62vw,16rem)] overflow-hidden rounded-full border-2 border-primary/40 bg-card p-1.5 shadow-2xl sm:w-64">
            <Image
              src="/profile.jpg"
              alt="Portrait of Bihari Fernando"
              width={640}
              height={640}
              sizes="(max-width: 640px) 62vw, 256px"
              preload
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="absolute right-0 top-[14%] max-w-44 rounded-lg border border-border bg-card px-3 py-2.5 shadow-lg sm:right-[2%] sm:px-4 sm:py-3">
            <p className="text-xs text-muted-foreground">Education</p>
            <p className="mt-1 text-sm font-bold leading-snug text-primary">
              BSc (Hons) Computer Science
            </p>
            <p className="text-xs text-muted-foreground">University of Jaffna</p>
          </div>
          <div className="absolute bottom-[12%] left-0 max-w-44 rounded-lg border border-border bg-card px-3 py-2.5 shadow-lg sm:left-[2%] sm:px-4 sm:py-3">
            <p className="text-xs text-muted-foreground">Projects</p>
            <p className="mt-1 text-sm font-bold text-primary">
              Enterprise & full stack
            </p>
            <p className="text-xs text-muted-foreground">
              Java · React · Node.js
            </p>
          </div>
        </div>
      </div>

      <Link
        href="#about"
        className="mx-auto mt-16 text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll to About section"
      >
        <ArrowDown className="h-5 w-5" />
      </Link>
    </section>
  );
}
