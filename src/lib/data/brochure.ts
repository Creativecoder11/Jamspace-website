/** The studio brochure, previewed as a flip book and offered as a download. */
export const brochure = {
  /** Replace public/brochure.pdf to update the brochure — pages are rendered from it in the browser. */
  href: "/brochure.pdf",
  /** The file the Download button saves — public/brochure-download.pdf. */
  downloadHref: "/brochure-download.pdf",
  downloadName: "Jam-Space-Brochure.pdf",
  title: "Brochure",
  /** A page that opens straight into the preview, for sharing. */
  previewHref: "/brochure",
} as const;
