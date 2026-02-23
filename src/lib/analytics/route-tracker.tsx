// src/lib/analytics/route-tracker.tsx
"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID, gtag } from "./gtag";

export default function RouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const qs = searchParams?.toString();
    const page_path = qs ? `${pathname}?${qs}` : pathname;

    gtag("config", GA_MEASUREMENT_ID, {
      page_path,
      debug_mode: process.env.NODE_ENV === "development",
    });
  }, [pathname, searchParams]);

  return null;
}
