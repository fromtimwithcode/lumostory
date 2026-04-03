import { Button } from "@/components/ui/button";
import { StarsIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section id="get-started" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary/90 to-lumo-sky px-6 py-16 text-center sm:px-16 sm:py-20">
          {/* Decorative circles */}
          <div className="absolute -top-12 -left-12 size-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-8 -right-8 size-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to make bedtime magical?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Start creating personalized stories your children will treasure.
              It only takes a minute.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="mt-8 text-base px-8 py-5 bg-white text-primary hover:bg-white/90"
              render={<Link href="#get-started" />}
            >
              <HugeiconsIcon icon={StarsIcon} className="size-5" />
              Get Started Free
            </Button>
            <p className="mt-4 text-sm text-primary-foreground/60">
              No credit card required
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
