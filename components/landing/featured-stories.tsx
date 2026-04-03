"use client";

import { useState } from "react";
import { StoryCard } from "./story-card";
import { Button } from "@/components/ui/button";

const ageFilters = ["All", "2-4", "5-7", "8-10"];

const stories = [
  {
    title: "The Moonlit Garden",
    description:
      "A curious bunny discovers a hidden garden that only blooms under moonlight, filled with flowers that sing lullabies.",
    ageRange: "2-4",
    category: "🌙",
    duration: "5 min",
    gradient: "bg-gradient-to-br from-lumo-sky/30 to-secondary/20",
  },
  {
    title: "Captain Stardust's Voyage",
    description:
      "Join Captain Stardust on an interstellar adventure to find the lost constellation and bring light back to the sky.",
    ageRange: "5-7",
    category: "🚀",
    duration: "8 min",
    gradient: "bg-gradient-to-br from-primary/15 to-lumo-sky/20",
  },
  {
    title: "The Dragon Who Loved Pancakes",
    description:
      "A friendly dragon learns that the best treasure isn't gold — it's a stack of warm blueberry pancakes shared with friends.",
    ageRange: "2-4",
    category: "🐉",
    duration: "4 min",
    gradient: "bg-gradient-to-br from-lumo-blush/30 to-lumo-gold/20",
  },
  {
    title: "Whispers in the Enchanted Forest",
    description:
      "Two siblings follow mysterious whispers through an enchanted forest and discover the secret language of trees.",
    ageRange: "5-7",
    category: "🌲",
    duration: "10 min",
    gradient: "bg-gradient-to-br from-lumo-mint/30 to-primary/15",
  },
  {
    title: "The Cloud Painter",
    description:
      "A young artist discovers she can paint real clouds with her magic brushes, creating shapes that tell stories in the sky.",
    ageRange: "8-10",
    category: "🎨",
    duration: "12 min",
    gradient: "bg-gradient-to-br from-secondary/20 to-lumo-blush/20",
  },
  {
    title: "The Sleepy Lighthouse Keeper",
    description:
      "An old lighthouse keeper shares tales of the sea with a little girl who can't sleep, each story more wondrous than the last.",
    ageRange: "8-10",
    category: "🏠",
    duration: "15 min",
    gradient: "bg-gradient-to-br from-lumo-gold/20 to-lumo-sky/30",
  },
];

export function FeaturedStories() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? stories
      : stories.filter((s) => s.ageRange === activeFilter);

  return (
    <section id="stories" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Featured Stories
          </h2>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked tales to delight young minds. Filter by age to find the
            perfect bedtime adventure.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-10">
          {ageFilters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              className="rounded-full px-5"
            >
              {filter === "All" ? "All Ages" : `Ages ${filter}`}
            </Button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((story) => (
            <StoryCard key={story.title} {...story} />
          ))}
        </div>
      </div>
    </section>
  );
}
