"use client";

import { useState } from "react";
import { Stars } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StoryOptionPill } from "@/components/landing/story-option-pill";
import {
  READING_LEVELS,
  STORY_THEMES,
  type ReadingLevel,
  type StoryTheme,
  type StoryOptions,
} from "@/lib/types/story";

interface CreationFormProps {
  onSubmit: (options: StoryOptions) => void;
  disabled?: boolean;
}

export function CreationForm({ onSubmit, disabled }: CreationFormProps) {
  const [readingLevel, setReadingLevel] = useState<ReadingLevel>("6-8");
  const [theme, setTheme] = useState<StoryTheme>("Adventure");
  const [customPrompt, setCustomPrompt] = useState("");

  const handleSubmit = () => {
    onSubmit({
      readingLevel,
      theme,
      customPrompt: customPrompt.trim() || undefined,
    });
  };

  return (
    <div className="mx-auto w-full max-w-xl space-y-8 px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Create a Story</h1>
        <p className="mt-2 text-muted-foreground">
          Pick a reading level and theme to get started
        </p>
      </div>

      {/* Reading Level */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Reading Level
        </h2>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(READING_LEVELS) as ReadingLevel[]).map((level) => (
            <StoryOptionPill
              key={level}
              label={READING_LEVELS[level].label}
              selected={readingLevel === level}
              onClick={() => setReadingLevel(level)}
            />
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Theme
        </h2>
        <div className="flex flex-wrap gap-2">
          {STORY_THEMES.map((t) => (
            <StoryOptionPill
              key={t}
              label={t}
              selected={theme === t}
              onClick={() => setTheme(t)}
            />
          ))}
        </div>
      </div>

      {/* Custom Prompt */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Add your own twist{" "}
          <span className="font-normal normal-case">(optional)</span>
        </h2>
        <input
          type="text"
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="e.g. 'featuring a brave fox named Maple'"
          maxLength={500}
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Submit */}
      <Button
        onClick={handleSubmit}
        disabled={disabled}
        size="lg"
        className="w-full gap-2 rounded-xl py-6 text-base font-semibold"
      >
        <Stars className="size-5" />
        Create Story
      </Button>
    </div>
  );
}
