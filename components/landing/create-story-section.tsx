"use client";

import { Button } from "@/components/ui/button";
import { StoryOptionPill } from "./story-option-pill";
import {
  CheckmarkCircle01Icon,
  StarsIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

const features = [
  "Choose from dozens of characters, settings & moods",
  "Write your own custom prompts for unique stories",
  "Age-appropriate language and themes",
  "Save favorites to read again and again",
];

export function CreateStorySection() {
  return (
    <section
      id="create"
      className="py-20 sm:py-28 bg-gradient-to-b from-background to-secondary/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Story builder mockup */}
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl border border-border/50 bg-card p-6 shadow-sm">
              <p className="text-sm font-semibold text-muted-foreground mb-3">
                Characters
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <StoryOptionPill label="Princess" selected />
                <StoryOptionPill label="Dragon" />
                <StoryOptionPill label="Robot" />
                <StoryOptionPill label="Unicorn" />
              </div>

              <p className="text-sm font-semibold text-muted-foreground mb-3">
                Setting
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <StoryOptionPill label="Enchanted Forest" selected />
                <StoryOptionPill label="Outer Space" />
                <StoryOptionPill label="Under the Sea" />
              </div>

              <p className="text-sm font-semibold text-muted-foreground mb-3">
                Mood
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <StoryOptionPill label="Adventurous" selected />
                <StoryOptionPill label="Calm" />
                <StoryOptionPill label="Silly" />
                <StoryOptionPill label="Mysterious" />
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-3 text-sm text-muted-foreground italic">
                &ldquo;A brave princess and her dragon friend explore the
                enchanted forest...&rdquo;
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Create your own{" "}
              <span className="text-primary">magical story</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Mix and match characters, settings, and moods — or write your own
              prompt. Every story is unique, just like your child.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <HugeiconsIcon
                    icon={CheckmarkCircle01Icon}
                    className="size-5 text-primary mt-0.5 shrink-0"
                  />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="mt-8 text-base px-6 py-5" render={<Link href="#get-started" />}>
              <HugeiconsIcon icon={StarsIcon} className="size-5" />
              Start Creating
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
