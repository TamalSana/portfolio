import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ProjectWindow } from "@/components/ui/project-window";
import { featuredProjects, projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Coursework and personal coding projects built by Tamal Sana.",
};

export default function ProjectsPage() {
  const more = projects.filter((p) => !p.featured);

  return (
    <div className="pt-32 pb-28">
      <Container>
        <Eyebrow>projects</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.025em] text-bone sm:text-5xl">
          Things I&apos;ve built while learning.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone-dim">
          Featured full-stack, IoT, and wayfinding builds alongside CLI,
          networking, and browser practice projects.
        </p>
      </Container>

      <Container className="mt-16 space-y-20">
        {featuredProjects.map((p, i) => (
          <article
            key={p.slug}
            className="group grid items-center gap-8 border-t border-line pt-12 lg:grid-cols-2 lg:gap-14"
          >
            <Link href={`/projects/${p.slug}`} className="block">
              <ProjectWindow
                repoName={p.repoName}
                stack={p.stack}
                year={p.year}
                summary={p.oneLiner}
              />
            </Link>

            <div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-ember tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-muted">{p.year}</span>
              </div>

              <Link href={`/projects/${p.slug}`} className="inline-block">
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-bone transition-colors group-hover:text-ember sm:text-3xl">
                  {p.name}
                </h2>
              </Link>
              <p className="mt-1.5 font-mono text-sm text-muted">{p.tagline}</p>

              <p className="mt-5 max-w-xl text-[0.97rem] leading-relaxed text-bone-dim">
                {p.summary}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded border border-line px-2.5 py-1 text-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-6 font-mono text-sm">
                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1.5 text-ember transition-colors hover:text-ember-bright"
                >
                  Details
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {p.repoUrl && (
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-bone"
                  >
                    GitHub Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </Container>

      <Container className="mt-24 border-t border-line pt-16">
        <Eyebrow>other projects</Eyebrow>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {more.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group block"
            >
              <ProjectWindow
                repoName={p.repoName}
                stack={p.stack}
                year={p.year}
                summary={p.oneLiner}
              />
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-bone transition-colors group-hover:text-ember">
                  {p.name}
                </h3>
                <span className="font-mono text-xs text-muted">{p.year}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-muted">{p.tagline}</p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
