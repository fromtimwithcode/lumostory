"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MagicWand03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-full items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-2xl bg-card px-8 py-10 shadow-md shadow-black/5">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-1.5 select-none">
            <HugeiconsIcon
              icon={MagicWand03Icon}
              className="size-6 text-primary"
            />
            <span className="font-[family-name:var(--font-bungee)] text-lg uppercase tracking-wide leading-none">
              LumoStory
            </span>
          </Link>
          <h1 className="mt-5 text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to continue creating stories
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/app");
          }}
          className="mt-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="text-xs text-muted-foreground">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="h-10"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password" className="text-xs text-muted-foreground">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Your password"
              className="h-10"
            />
          </div>
          <Button type="submit" size="lg" className="w-full h-10 text-sm font-semibold mt-1">
            Continue
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/login" className="text-primary hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
