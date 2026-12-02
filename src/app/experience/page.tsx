import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { education, milestones } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Education, coursework, and learning milestones of Tamal Sana.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-32 pb-28">
      <Container>
        <Eyebrow>experience &amp; education</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.025em] text-bone sm:text-5xl">
          Building a foundation in Computer Science.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone-dim">
          Currently a 3rd-year undergraduate focused on core CS coursework,
          hands-on coding practice, and preparing for my first industry
          internships.
        </p>
      </Container>

      <Container className="mt-16 border-t border-line pt-14">
        <Eyebrow>learning timeline</Eyebrow>
        <div className="mt-8 divide-y divide-line border-t border-b border-line">
          {milestones.map((m) => (
            <div
              key={m.title}
              className="grid gap-4 py-8 md:grid-cols-[0.9fr_1.6fr] md:gap-10"
            >
              <div>
                <p className="font-mono text-xs text-ember">{m.period}</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-bone">
                  {m.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-muted">{m.context}</p>
              </div>
              <div>
                <p className="text-[0.97rem] leading-relaxed text-bone-dim">
                  {m.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {m.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-sm leading-relaxed text-bone-dim"
                    >
                      <span className="mt-2 h-px w-3 shrink-0 bg-ember/60" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-20 grid gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>education</Eyebrow>
          <h2 className="mt-5 font-display text-xl font-semibold text-bone">
            {education.program}
          </h2>
          <p className="mt-1.5 font-mono text-sm text-muted">
            {education.institution} · {education.location}
          </p>
          <p className="mt-1 font-mono text-xs text-ember">{education.period}</p>
        </div>

        <div>
          <Eyebrow>relevant coursework</Eyebrow>
          <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
            {education.coursework.map((course) => (
              <li
                key={course}
                className="rounded border border-line bg-surface px-3 py-1.5 text-bone-dim"
              >
                {course}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
