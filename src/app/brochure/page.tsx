import type { Metadata } from "next";
import { BrochurePreview } from "@/components/sections/brochure/BrochurePreview";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Company Brochure | Jam Space",
  description:
    "Browse the Jam Space company brochure: our interior design, architecture, custom furniture and visualisation work in Dhaka. Preview it online or download the PDF.",
  path: "/brochure",
});

export default function BrochurePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Brochure", path: "/brochure" }])} />
      <BrochurePreview />
    </>
  );
}
