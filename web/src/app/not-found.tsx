"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { t } from "@/i18n";

export default function NotFound() {
  // This page is prerendered in the build-time locale; render the text only on the
  // client so a reader in another locale gets no hydration mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <main className="min-h-dvh" aria-busy="true" />;
  return (
    <main className="public-notice flex min-h-dvh items-center justify-center px-5 py-6 text-center">
      <div className="w-full min-w-0 max-w-md">
        <p className="font-semibold text-muted-foreground text-sm tabular-nums tracking-widest">404</p>
        <h1 className="mt-2 text-balance font-semibold text-2xl leading-snug sm:text-3xl">{t("Page not found.")}</h1>
        <p className="mt-2 text-pretty text-base text-muted-foreground leading-relaxed">
          {t("The page you are looking for could not be found.")}
        </p>
        <Button asChild variant="outline" className="mt-6 h-auto min-h-11 max-w-full whitespace-normal px-5 py-2">
          <Link prefetch={false} replace href="/function/tasks">
            {t("Go back home")}
          </Link>
        </Button>
      </div>
    </main>
  );
}
