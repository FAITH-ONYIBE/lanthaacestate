import { Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bp-grid flex min-h-[70vh] items-center bg-navy-900 py-20">
      <Container className="text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-orange-500/10 text-orange-400">
          <Compass className="size-8" aria-hidden="true" />
        </span>
        <p className="bp-eyebrow mt-6 justify-center text-orange-400">Error 404</p>
        <h1 className="mx-auto mt-5 max-w-xl font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
          Looks Like This Page Was Never <span className="text-orange-500">Built</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/properties" variant="outline" size="lg" icon={false}>
            Browse Properties
          </Button>
        </div>
      </Container>
    </section>
  );
}
