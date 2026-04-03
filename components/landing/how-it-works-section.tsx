import {
  Cursor01Icon,
  MagicWand01Icon,
  BookOpen01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const steps = [
  {
    number: "1",
    icon: Cursor01Icon,
    title: "Choose or Create",
    description:
      "Pick a story from our curated collection or build your own by choosing characters, settings, and moods.",
  },
  {
    number: "2",
    icon: MagicWand01Icon,
    title: "Watch the Magic",
    description:
      "Our story engine weaves your choices into a beautifully crafted, age-appropriate bedtime tale.",
  },
  {
    number: "3",
    icon: BookOpen01Icon,
    title: "Read & Dream",
    description:
      "Snuggle up and read together. Save your favorites so your child can enjoy them again and again.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to a magical bedtime story.
          </p>
        </div>

        <div className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          {/* Dotted connector line (desktop) */}
          <div className="absolute top-16 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] hidden h-0.5 border-t-2 border-dashed border-border md:block" />

          {steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <div className="mx-auto mb-6 flex size-32 items-center justify-center rounded-full bg-primary/10">
                <div className="flex size-20 items-center justify-center rounded-full bg-primary/20">
                  <HugeiconsIcon
                    icon={step.icon}
                    className="size-10 text-primary"
                  />
                </div>
              </div>
              <div className="mb-2 inline-flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {step.number}
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
