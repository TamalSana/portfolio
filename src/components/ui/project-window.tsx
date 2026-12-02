import { profile } from "@/content/site";

export function ProjectWindow({
  repoName,
  stack,
  year,
  summary,
}: {
  repoName: string;
  stack: string[];
  year: string;
  summary: string;
}) {
  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-line bg-surface transition-colors group-hover:border-field">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
          <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
          <span className="h-2.5 w-2.5 rounded-full bg-dot-inactive" />
        </div>
        <span className="truncate font-mono text-[0.7rem] text-muted">
          {profile.brandLeft}/{repoName}
        </span>
        <span className="font-mono text-[0.65rem] text-muted tabular-nums">
          {year}
        </span>
      </div>

      <div className="flex min-h-[170px] flex-col justify-between p-5">
        <p className="text-sm leading-relaxed text-bone-dim">{summary}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5 font-mono text-[0.7rem]">
          {stack.slice(0, 4).map((item) => (
            <li
              key={item}
              className="rounded-sm border border-line bg-ink/70 px-2 py-0.5 text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
