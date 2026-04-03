import Image from "next/image";
import { Button } from "@/components/ui/button";
import { StarsIcon, BookOpen01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative flex min-h-full items-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none lg:mx-0">
            <Image
              src="/hero.png"
              alt="A child reading a magical storybook under the stars"
              width={2400}
              height={1792}
              priority
              className="rounded-3xl"
            />
          </div>

          <div className="flex flex-col items-start">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Bedtime stories they{" "}
              <span className="text-primary">ask for</span> every night
            </h1>

            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Your child picks the characters, the setting, and the mood.
              In seconds, they get a one-of-a-kind story made just for them —
              and bedtime becomes the highlight of the day.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" nativeButton={false} className="text-base px-6 py-5" render={<Link href="/login" />}>
                <HugeiconsIcon icon={StarsIcon} className="size-5" />
                Make Your First Story Free
              </Button>
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                className="text-base px-6 py-5"
                render={<Link href="#stories" />}
              >
                <HugeiconsIcon icon={BookOpen01Icon} className="size-5" />
                See Examples
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
