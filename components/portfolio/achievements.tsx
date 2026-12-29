"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Award, Calendar, ExternalLink, X } from "lucide-react";

const certifications = [
  {
    title: "AI/ML Engineer – Stage 1 & 2",
    issuer: "SLIIT",
    date: "2025",
    logoUrl: "/certificates/AIMl1.png",
  },
  {
    title: "Introduction to GitOps (LFS169)",
    issuer: "The Linux Foundation",
    date: "2026",
    credentialId: "LF-hh1rhl1jfu",
    logoUrl: "/certificates/linux.png",
  },
  {
    title: "Introduction to Large Language Models",
    issuer: "Google Cloud",
    date: "2024",
    credentialUrl:
      "https://www.skills.google/public_profiles/81464639-3ad2-464a-917e-7b7a7c7d76bc/badges/8490309",
    logoUrl: "/certificates/llm.png",
  },
  {
    title: "Mastering Deep Learning Workshop",
    issuer: "IEEE Computer Society – University of Jaffna",
    date: "2024",
    logoUrl: "/certificates/deepL.jpg",
  },
  {
    title: "TECHXCELERATE: Test Automation Workshop",
    issuer: "IEEE Student Branch – University of Jaffna",
    date: "2026",
    logoUrl: "/certificates/tech.jpg",
  },
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    date: "2026",
    credentialId: "WfplPkpMkF",
    logoUrl: "/certificates/python.png",
  },
];

const awards = [
  {
    title: "Top 5 Team – FuelAsia International Innovation Competition",
    description:
      "Selected among the top five teams in an international innovation competition.",
    year: "2024",
  },
  {
    title: "Finalist – Hack Like a Girl, SLASSCOM",
    description:
      "Reached the finalist stage of the SLASSCOM Hack Like a Girl competition.",
    year: "2024",
  },
];

export function Achievements() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCert(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <section id="achievements" className="section-shell bg-card/30">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">06 / RECOGNITION</p>
          <h2 className="section-title">Certifications & achievements</h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Award aria-hidden="true" className="h-5 w-5 text-primary" />
              Certifications
            </h3>
            <div className="grid gap-3">
              {certifications.map((certification) => (
                <article
                  key={certification.title}
                  className="flex items-center gap-4 rounded-lg border border-border bg-background/80 p-4"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(certification.logoUrl)}
                    className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label={`View ${certification.title} certificate`}
                  >
                    <Image
                      src={certification.logoUrl}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium leading-5 text-foreground">
                      {certification.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {certification.issuer} · {certification.date}
                    </p>
                    {certification.credentialId && (
                      <p className="mt-1 font-mono text-xs text-muted-foreground">
                        ID: {certification.credentialId}
                      </p>
                    )}
                  </div>
                  {certification.credentialUrl && (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${certification.title} credential`}
                      className="shrink-0 text-muted-foreground transition-colors hover:text-primary"
                    >
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Award aria-hidden="true" className="h-5 w-5 text-primary" />
              Awards
            </h3>
            <div className="space-y-3">
              {awards.map((award) => (
                <article
                  key={award.title}
                  className="rounded-lg border border-border bg-background/80 p-5"
                >
                  <h4 className="font-semibold text-foreground">
                    {award.title}
                  </h4>
                  <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                    {award.year}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {award.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5"
          onClick={() => setSelectedCert(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 text-white transition-colors hover:text-primary"
            onClick={() => setSelectedCert(null)}
            aria-label="Close certificate preview"
          >
            <X className="h-7 w-7" />
          </button>
          <Image
            src={selectedCert}
            alt="Certificate"
            width={1600}
            height={1200}
            sizes="(max-width: 768px) 95vw, 80vw"
            className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
