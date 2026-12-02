import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import {
  Container,
  Eyebrow,
  SectionHeading,
} from "@/components/ui/primitives";
import { ProjectWindow } from "@/components/ui/project-window";
import {
  capabilities,
  featuredProjects,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-t border-line/60 py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>selected work</Eyebrow>
              <SectionHeading className="mt-5 max-w-xl">
                Projects I&apos;ve built so far.
              </SectionHeading>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-ember"
            >
              All projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p) => (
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
                  <h3 className="font-display text-xl font-semibold text-bone transition-colors group-hover:text-ember">
                    {p.name}
                  </h3>
                  <span className="font-mono text-xs text-muted">{p.year}</span>
                </div>
                <p className="mt-1 text-sm text-bone-dim">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line/60 py-20 sm:py-28">
        <Container>
          <Eyebrow>what I&apos;m building</Eyebrow>
          <div className="mt-10 border-t border-line">
            {capabilities.map((c, i) => (
              <div
                key={c.title}
                className="grid gap-3 border-b border-line py-7 md:grid-cols-[1fr_1.8fr] md:gap-10"
              >
                <h2 className="flex items-baseline gap-3 font-display text-lg font-semibold text-bone">
                  <span className="font-mono text-xs text-ember tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.title}
                </h2>
                <p className="text-[0.97rem] leading-relaxed text-bone-dim">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
