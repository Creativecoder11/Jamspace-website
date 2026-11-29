"use client";

import { useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { trackBrochureOpen } from "@/lib/analytics";

// The flip book reads the browser as it starts, so it only renders on the client.
// The plain backdrop holds the screen until it loads, so the page behind never flashes.
const BrochureModal = dynamic(
  () => import("@/components/sections/brochure/BrochureModal").then((m) => m.BrochureModal),
  { ssr: false, loading: () => <div className="fixed inset-0 z-100 bg-[#efebe4]" /> },
);

/** The brochure page: opens straight into the preview; closing it goes to the home page. */
export function BrochurePreview() {
  const router = useRouter();

  useEffect(() => {
    trackBrochureOpen("direct_link");
  }, []);

  const close = useCallback(() => router.push("/"), [router]);

  return <BrochureModal onClose={close} />;
}
