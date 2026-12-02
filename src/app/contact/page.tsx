import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ContactForm } from "@/components/ui/contact-form";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Tamal Sana.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-[85dvh] items-center pt-32 pb-24">
      <Container className="w-full">
        <Eyebrow>contact</Eyebrow>
        <h1 className="mt-6 font-display text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.03em] text-bone sm:text-[4rem]">
          Let&apos;s build something.
        </h1>

        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="max-w-md text-lg leading-relaxed text-bone-dim">
              Open to student internships, collaborative projects, and learning
              opportunities. Email or GitHub are the fastest ways to reach me.
            </p>

            <div className="mt-9">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-3 font-display text-xl text-bone transition-colors hover:text-ember sm:text-2xl"
              >
                <Mail className="h-5 w-5 text-ember" />
                {profile.email}
              </a>
            </div>

            <ul className="mt-10 space-y-3 font-mono text-sm">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone transition-colors hover:text-ember"
                >
                  github.com/TamalSana
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone transition-colors hover:text-ember"
                >
                  discord.gg/Amtal
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-muted">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
