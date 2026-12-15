export type ShippedLinkKind = "website" | "code" | "app-store" | "google-play" | "chrome-web-store";

export interface ShippedLink {
  kind: ShippedLinkKind;
  /** Leave out with soon: true for a store listing that isn't live yet. */
  url?: string;
  /** Shows the link as "<label> soon", not clickable. */
  soon?: boolean;
  /** Overrides the default label for the kind. */
  label?: string;
}

export interface ShippedItem {
  id: string;
  title: string;
  /** One line under the title, e.g. "Anime discovery app". */
  tagline: string;
  description: string;
  /** Source image in assets/shipped/; scripts/thumbs.mjs makes the WebP sizes. */
  thumbnail: string;
  /** Year it shipped, e.g. "2025". */
  year?: string;
  /** "iOS", "Web", "Chrome extension"... */
  platforms: string[];
  /** Shows a "Closed source" note when there's no code link. */
  closedSource?: boolean;
  /** "soon" shows a "Case study soon" badge; a URL links to the case study. */
  caseStudy?: "soon" | string;
  links?: ShippedLink[];
}

export interface ShippedData {
  products: ShippedItem[];
  agents: ShippedItem[];
}
