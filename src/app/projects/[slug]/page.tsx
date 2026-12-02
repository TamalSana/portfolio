import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { projects } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.oneLiner,
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const paras = p.detail.split(/\n\n+/);

  return (
    <div className="pt-28 pb-28">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-bone"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>

        <div className="mt-9 flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="text-ember tabular-nums">{p.year}</span>
          <span className="h-px w-6 bg-line" />
          <span className="text-muted">{p.tagline}</span>
        </div>

        <h1 className="mt-4 font-display text-[2.6rem] font-semibold leading-[1] tracking-[-0.03em] text-bone sm:text-5xl">
          {p.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-bone-dim">
          {p.oneLiner}
        </p>

        {p.repoUrl && (
          <div className="mt-7 flex items-center gap-6 font-mono text-sm">
            <a
              href={p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ember transition-colors hover:text-ember-bright"
            >
              View on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </Container>

      <Container className="mt-14 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-5 text-[1.03rem] leading-relaxed text-bone-dim">
          {paras.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="lg:border-l lg:border-line lg:pl-12">
          <Eyebrow>highlights</Eyebrow>
          <ul className="mt-5 space-y-3">
            {p.highlights.map((h, i) => (
              <li
                key={i}
                className="flex gap-3 text-[0.95rem] leading-relaxed text-bone-dim"
              >
                <span className="mt-2.5 h-px w-3 shrink-0 bg-ember/60" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <Eyebrow className="mt-10">built with</Eyebrow>
          <ul className="mt-5 flex flex-wrap gap-2 font-mono text-[0.78rem]">
            {p.stack.map((s) => (
              <li
                key={s}
                className="rounded-sm bg-surface px-2.5 py-1 text-bone-dim"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="mt-24 border-t border-line pt-10">
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between gap-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Next project
          </span>
          <span className="inline-flex items-center gap-2 font-display text-xl font-semibold text-bone transition-colors group-hover:text-ember sm:text-2xl">
            {next.name}
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>
      </Container>
    </div>
  );
}
