export interface NavLink {
  label: string;
  href: string;
}

export type NavMenuItem = NavLink;

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  accent: "pink" | "yellow" | "teal" | "white";
  icon: "lshape" | "traiangle" | "mshape";
}

export interface SubService {
  label: string;
}

export interface Service {
  index: string;
  slug: string;
  title: string;
  heading?: string;
  description?: string;
  shortdescription?: string;
  image?: string;
  /** Alt text for `image`; falls back to the heading/title. */
  imageAlt?: string;
  subServices?: SubService[];
}

export interface Project {
  index: string;
  slug: string;
  name: string;
  location: string;
  category: string;
  image: string; // Grid thumbnail
  hero?: boolean;

  // Hero Banner
  year: string;
  service: string;
  style: string;
  heroImage: string;
  heroDescription: string;
  testimonial: { quote: string; author: string; role: string };

  // Story Bento
  overview: string;
  bentoImages: string[]; // Exactly 8 images
  videoSrc: string;
  videoPoster: string;

  // Design Scope
  scopeUnderstanding: string;
  scopeMaterials: string;
  scopeDescription: string;

  // Planning (Optional - leave empty/undefined if client hasn't provided it)
  planningItems?: { label: string; image: string }[];

  // Before / After
  /** Optional. When omitted, the section shows `afterImage` alone instead of the comparison slider. */
  beforeImage?: string;
  afterImage: string;

  // Challenges
  challengesMainImage: string;
  challengesBottomImage: string;
  /** Optional short line under the "Challenges & Solutions" heading. */
  challengesIntro?: string;
  challengesRows: { challenge: string; solution: string }[];
  /** Optional supporting line under "Ready to Create Your Dream Space?". */
  enquiryText?: string;

  // Highlight Slides
  /** `alt` is optional; without it the slide falls back to a generic description. */
  highlightSlides: { index: string; audience: string; image: string; alt?: string }[];
  /** Badge on each highlight slide; defaults to "Our Services Ideal For-". */
  highlightLabel?: string;

  /**
   * Optional, project-specific alt text for the detail page images (SEO + accessibility).
   * Any field left out falls back to the component's generic text.
   */
  imageAlts?: ProjectImageAlts;
}

export interface ProjectImageAlts {
  /** Listing/card image (`image`) used on Home, Projects and service pages. */
  card?: string;
  hero?: string;
  /** Same order as `bentoImages` (8 entries). */
  bento?: string[];
  /** Accessible label for the video tile (describes its poster image). */
  video?: string;
  before?: string;
  after?: string;
  challengesMain?: string;
  challengesBottom?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: string;
  /** Describes the project photo shown with the quote (no personal names). */
  imageAlt?: string;
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  /** Alt text for the card `image`; falls back to the title. */
  imageAlt?: string;
  heroImage?: string;
  /** Alt text for the article hero; falls back to `imageAlt`, then the title. */
  heroImageAlt?: string;

  author: string;
  readTime: string;
  overview: string;
  overviewImage: string;
  overviewImageAlt?: string;

  mainContent: string;

  bulletPoints: {
    heading: string;
    items: string[];
  }[];

  sideBySideSections: {
    heading: string;
    content: string;
    image: string;
    /** Falls back to the section heading. */
    imageAlt?: string;
    reverse?: boolean;
  }[];
}

export type StripImage = {
  image: string;
  alt: string;
  tickerText: string[];
};

export interface DesignPackage {
  stage: string;
  accent: "pink" | "yellow" | "teal";
  icon: "discover" | "design" | "deliver";
  tag: string;
  title: string;
  points: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceLink {
  label: string;
  href: string;
}

/** Content for a service details page (/services/[slug]). Numbering like "(01)" is added automatically. */
export interface ServiceDetailContent {
  /** Used in image alt text, e.g. "Interior Design". */
  name: string;
  meta: { title: string; description: string };
  hero: {
    /** Each entry is one line of the big heading. */
    titleLines: string[];
    intro: string;
    cta: ServiceLink;
    stripImages: string[];
    /** Alt text for each strip image, same order as `stripImages`. */
    stripImageAlts?: string[];
    about: string;
  };
  included: {
    intro: string;
    cta: ServiceLink;
    items: { title: string; image: string; alt?: string }[];
  };
  approach: {
    intro: string;
    cta: ServiceLink;
    /** Text link shown beside the steps. */
    projectsLink: ServiceLink;
    image: string;
    imageAlt?: string;
    steps: { title: string; description: string }[];
  };
  relatedProjects: {
    intro: string;
    cta: ServiceLink;
    /** Label on each project card, e.g. "View Project". */
    cardLabel: string;
    /**
     * `slug` must match a project in src/lib/data/projects.ts — its image and link
     * come from there. Name, location and category default to the case study's
     * own values; set them here only to override.
     */
    projects: { slug: string; name?: string; location?: string; category?: string }[];
  };
  whyChoose: {
    intro: string;
    cta: ServiceLink;
    /** Layout is designed for 4 cards. */
    reasons: { title: string; description: string }[];
  };
  audience: {
    /** Badge shown above each slide title, e.g. "Ideal For". */
    label: string;
    slides: { audience: string; image: string; alt?: string }[];
  };
  faq: {
    intro: string;
    items: FaqItem[];
  };
  /** The closing panel in the footer on this service's page. */
  closing: {
    titleLines: string[];
    cta: ServiceLink;
    /** Optional text link under the button. */
    secondaryCta?: ServiceLink;
  };
}
