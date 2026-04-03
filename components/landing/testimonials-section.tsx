import { Card, CardContent } from "@/components/ui/card";
import { StarIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const testimonials = [
  {
    quote:
      "My daughter asks for a new LumoStory every single night. The stories are so creative and perfectly age-appropriate.",
    name: "Sarah M.",
    context: "Mom of Lily, age 4",
    rating: 5,
  },
  {
    quote:
      "We love creating our own stories together. Last week we made one about a pirate cat — my son couldn't stop giggling!",
    name: "James K.",
    context: "Dad of Oliver, age 6",
    rating: 5,
  },
  {
    quote:
      "Finally, a story app that feels warm and thoughtful, not just screen time. Bedtime has become our favorite part of the day.",
    name: "Priya R.",
    context: "Mom of Ava, age 8",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <HugeiconsIcon
          key={i}
          icon={StarIcon}
          className="size-4 text-lumo-gold fill-lumo-gold"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-background to-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Loved by Families
          </h2>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            See what parents are saying about their LumoStory experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="border-border/50 bg-card"
            >
              <CardContent className="p-6">
                <StarRating count={t.rating} />
                <blockquote className="mt-4 text-sm leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-4 border-t border-border/50 pt-4">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.context}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
