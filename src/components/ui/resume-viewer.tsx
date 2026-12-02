"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { ctaClass } from "@/components/ui/primitives";

export function ResumeViewer({ resumeUrl }: { resumeUrl: string }) {
  const [status, setStatus] = useState<"checking" | "available" | "missing">(
    "checking"
  );

  useEffect(() => {
    let cancelled = false;
    fetch(resumeUrl, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) {
          setStatus(res.ok ? "available" : "missing");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [resumeUrl]);

  if (status === "available") {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <a href={resumeUrl} download className={ctaClass}>
            <Download className="h-4 w-4" />
            Download PDF
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-1 py-3 font-mono text-sm text-muted transition-colors hover:text-bone"
          >
            Open in new tab
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="overflow-hidden rounded-[var(--radius)] border border-line bg-surface">
          <iframe
            src={resumeUrl}
            title="Tamal Sana Resume"
            className="h-[78vh] min-h-[560px] w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius)] border border-dashed border-field bg-surface p-8 sm:p-10">
      <div className="flex items-start gap-4">
        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-ember" />
        <div>
          <h2 className="font-display text-lg font-semibold text-bone">
            {status === "checking"
              ? "Checking for resume PDF..."
              : "Resume PDF slot ready"}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-bone-dim">
            Place your PDF file at{" "}
            <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-xs text-ember">
              public/resume.pdf
            </code>{" "}
            (or attach it in chat so I can add it for you). Once present, this
            section will automatically display the embedded PDF viewer and
            download button.
          </p>
        </div>
      </div>
    </div>
  );
}
