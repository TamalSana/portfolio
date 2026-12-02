import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, ctaClass } from "@/components/ui/primitives";
import { profile } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="grid items-center gap-12 pb-20 pt-28 lg:min-h-[82dvh] lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pt-28 lg:pb-24">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-ember" aria-hidden />
            {profile.status}
          </div>

          <h1 className="mt-7 text-balance font-display text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.035em] text-bone sm:text-[3.8rem] lg:text-[4.4rem]">
            {profile.headlinePrefix}{" "}
            <span className="text-ember">{profile.headlineAccent}</span>{" "}
            {profile.headlineSuffix}
          </h1>

          <p className="mt-7 max-w-lg text-[1.02rem] leading-relaxed text-bone-dim sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/projects" className={ctaClass}>
              See the work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-1 py-3 font-mono text-sm text-muted transition-colors hover:text-bone"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Minimal static profile card replacing the 3D scene */}
        <div className="rounded-[var(--radius)] border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
              <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
              <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
            </div>
            <span className="font-mono text-[0.7rem] text-muted">
              profile.json
            </span>
          </div>

          <dl className="divide-y divide-line px-5 py-2 font-mono text-xs sm:text-[0.8rem]">
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-muted">name</dt>
              <dd className="text-right text-bone">{profile.name}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-muted">university</dt>
              <dd className="text-right text-bone">{profile.university}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-muted">standing</dt>
              <dd className="text-right text-ember">{profile.year}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-muted">location</dt>
              <dd className="text-right text-bone">{profile.location}</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
