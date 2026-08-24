"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { copy } from "@/content/copy";

export function LegalCloseButton({ className = "legal-close" }: { className?: string }) {
  const router = useRouter();

  const close = useCallback(() => {
    if (document.referrer.startsWith(window.location.origin)) {
      router.back();
      return;
    }
    router.push("/");
  }, [router]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  return <button type="button" className={className} onClick={close} aria-label={copy("legal.close.label")}><span aria-hidden="true">×</span><strong data-copy-id="legal.close">{copy("legal.close")}</strong></button>;
}
