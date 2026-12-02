import Link from "next/link";
import { Container, ctaClass } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <div className="flex min-h-[75dvh] items-center pt-24 pb-20">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-bone sm:text-5xl">
          Page not found.
        </h1>
        <p className="mt-4 max-w-md text-bone-dim">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-8">
          <Link href="/" className={ctaClass}>
            Back home
          </Link>
        </div>
      </Container>
    </div>
  );
}
