import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-kicker">05 / EDUCATION</p>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-primary">
                  2022 — 2027
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  B.Sc. (Hons) in Computer Science
                </h3>
                <p className="mt-1 text-muted-foreground">
                  University of Jaffna
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  GPA: <span className="text-foreground">3.4 / 4.0</span>
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-semibold text-foreground">
              School qualifications
            </h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">
                  G.C.E. Advanced Level · Mathematics Stream
                </dt>
                <dd className="mt-1 font-medium text-foreground">3B</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">
                  G.C.E. Ordinary Level
                </dt>
                <dd className="mt-1 font-medium text-foreground">7A, 2B</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
