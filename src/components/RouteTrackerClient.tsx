"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function RouteTrackerClient() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Example: build full URL path
    const qs = searchParams?.toString();
    const url = qs ? `${pathname}?${qs}` : pathname;

    // TODO: your analytics call here (gtag/GA4/etc.)
    // console.log("Route view:", url);
  }, [pathname, searchParams]);

  return null;
}