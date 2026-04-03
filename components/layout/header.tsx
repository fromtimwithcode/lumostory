"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";
import { MagicWand03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const navLinks = [
  { href: "#stories", label: "Stories" },
  { href: "#create", label: "Create" },
  { href: "#how-it-works", label: "How It Works" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-1.5 select-none">
          <HugeiconsIcon
            icon={MagicWand03Icon}
            className="size-7 text-primary"
          />
          <span className="font-[family-name:var(--font-bungee)] text-2xl uppercase tracking-wide leading-none">
            LumoStory
          </span>
        </Link>

        {/* <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav> */}

        <div className="flex items-center gap-3">
          <Button size="lg" nativeButton={false} className="text-sm sm:text-base sm:px-5 sm:py-5" render={<Link href="/login" />}>
            Get Started
          </Button>
          {/* <MobileNav /> */}
        </div>
      </div>
    </header>
  );
}
