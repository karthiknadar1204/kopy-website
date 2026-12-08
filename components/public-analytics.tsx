"use client";

import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { publicPageView } from "@/lib/analytics";

export function PublicAnalytics({ paths }: { paths: string[] }) {
  const pathname = usePathname();
  if (!pathname || !paths.includes(pathname)) return null;
  return <Analytics beforeSend={(event) => publicPageView(event, paths)} />;
}
