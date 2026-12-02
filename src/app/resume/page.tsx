import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ResumeViewer } from "@/components/ui/resume-viewer";
import {
  education,
  featuredProjects,
  profile,
  skills,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume and academic profile of ${profile.name}.`,
};

export default function ResumePage() {
  return (
    <div className="pt-32 pb-28">
      <Container>
        <Eyebrow>resume</Eyebrow>
        <h1 className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.025em] text-bone sm:text-5xl">
          Curriculum Vitae
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-dim">
          {profile.year} at {profile.university}. Download or view the PDF
          below, or browse the quick summary.
        </p>

        <div className="mt-10">
          <ResumeViewer resumeUrl={profile.resumeUrl} />
        </div>
      </Container>

      <Container className="mt-20 border-t border-line pt-14">
        <Eyebrow>summary</Eyebrow>
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ember">
              Education
            </h2>
            <p className="mt-3 font-display text-xl font-semibold text-bone">
              {education.program}
            </p>
            <p className="mt-1 font-mono text-sm text-muted">
              {education.institution} · {education.period}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">
              Coursework: {education.coursework.join(", ")}.
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ember">
              Selected Projects
            </h2>
            <ul className="mt-3 space-y-3">
              {featuredProjects.map((p) => (
                <li key={p.slug} className="text-sm leading-relaxed">
                  <span className="font-medium text-bone">{p.name}</span>{" "}
                  <span className="font-mono text-xs text-muted">
                    ({p.stack.slice(0, 3).join(", ")})
                  </span>
                  <p className="text-bone-dim">{p.oneLiner}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ember">
            Technical Skills
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="font-mono text-xs text-bone">{group.group}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone-dim">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
