export interface CtaLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Design frame (px) the uncropped original is fitted into with CSS. */
  frame?: { width: number; height: number };
  /**
   * Figma crop of the original as fractions [x, y, width, height]; without it the photo is
   * centred with object-fit: cover (Figma "Fill").
   */
  crop?: [number, number, number, number];
  /** Mirror horizontally (Figma layer flipped). */
  flipX?: boolean;
  /** Skip Next.js image optimization (needed for transparent RGBA cut-outs). */
  unoptimized?: boolean;
}

/* ---------- Hero ---------- */

export interface HeroSlide {
  title: string[];
  highlight: string[];
  description: string;
  /** Max width of the description in design px. */
  descriptionWidth?: number;
  /** Description font size in px (defaults to 16). */
  descriptionSize?: number;
  /** Extra top offset (px) used to balance the text block vertically. */
  offset?: number;
}

export type HeroImage = {
  src: string;
  alt: string;
  intrinsic: [number, number];
} & (
  | {
      /** Positioned on a 1440px design stage: left/width are design px (scaled as %), top is px. */
      anchor?: "stage";
      left: number;
      top: number;
      width: number;
    }
  | {
      /** Full-height photo pinned to the right edge of the banner. */
      anchor: "right";
    }
);

export interface HeroContent {
  slides: HeroSlide[];
  image: HeroImage;
  /** Centre of the top-left decorative ring, in design px. */
  rings: { x: number; y: number };
}

/* ---------- Stream pages ---------- */

export type StreamTheme = "fashion" | "digital" | "interior";

export interface HeadingContent {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  mark?: "lg" | "sm";
  titleMaxWidth?: number;
  subtitleMaxWidth?: number;
}

export interface IconItem {
  icon: string;
  label: string;
}

export interface ProgramDetail {
  strong: string;
  text?: string;
}

export interface Program {
  image: ImageAsset;
  badge: string;
  title: string;
  details: ProgramDetail[];
  disciplines?: string;
}

export interface ProgramsContent {
  heading: HeadingContent;
  /** Wide cards with the image on the left (two per row). */
  featured?: Program[];
  /** Tall cards with the image on top (three per row). */
  grid?: Program[];
}

export interface CompareContent {
  heading: HeadingContent;
  columns: string[];
  rows: string[][];
  /** Text shown before the enquiry button, e.g. "Still unsure?". */
  ctaLead?: string;
  /** Narrow tables (two programs) are centred at 886px. */
  narrow?: boolean;
}

export interface CurriculumModule {
  title: string;
  tag?: string;
  items?: string[];
  text?: string;
}

export interface OutcomeItem {
  icon: string;
  title: string;
  text?: string;
}

export interface OutcomeContent {
  title: string;
  tagline?: string;
  items: OutcomeItem[];
}

export interface CurriculumContent {
  heading: HeadingContent;
  modules: CurriculumModule[];
  /** Interior uses a narrower, five-column module row. */
  narrow?: boolean;
  outcome: OutcomeContent;
}

export interface CareersContent {
  title: string;
  subtitle: string;
  mark?: "lg" | "sm";
  rows: IconItem[][];
}

export interface AudienceContent {
  title: string;
  subtitle: string;
  mark?: "lg" | "sm";
  items: string[];
}

export interface DifferenceContent {
  image: ImageAsset;
  /** Rendered image size in design px; the photo is cropped to fill it. */
  imageSize: [number, number];
  mark?: "lg" | "sm";
  /** Card label size in px. */
  textSize: number;
  items: IconItem[];
}

/** Sections whose top spacing can be tuned per page (the Figma frames use different gaps). */
export type StreamSection = "programs" | "compare" | "curriculum" | "careers" | "audience" | "difference" | "studio";

export interface StreamPageContent {
  theme: StreamTheme;
  /** Optional per-page top padding overrides in px (desktop only). */
  spacing?: Partial<Record<StreamSection, number>>;
  hero: HeroContent;
  features: IconItem[];
  programs: ProgramsContent;
  compare: CompareContent;
  curriculum: CurriculumContent;
  careers: CareersContent;
  audience: AudienceContent;
  difference: DifferenceContent;
}

/* ---------- Course detail pages ---------- */

export interface SizedIcon {
  icon: string;
  label: string;
  /** Rendered icon size in design px (defaults to the section's standard size). */
  size?: [number, number];
}

export interface CourseStat {
  icon: string;
  size: [number, number];
  /** Small uppercase label above the value, e.g. "Learning Hours". */
  label?: string;
  value: string;
  /** Small uppercase unit after the value, e.g. "Year". */
  unit?: string;
  /** Render the value as a two-line text label (e.g. "AI-Integrated Learning"). */
  text?: boolean;
  /** Max width of a text label in px (default 150). */
  textWidth?: number;
}

export interface CourseFaq {
  question: string;
  answer: string;
}

/** Copy that may contain **bold** runs (rendered as <strong>). */
export type RichText = string;

/** Card grid sizes in design px; rows are centred, so a short last row sits in the middle. */
export interface CourseCardGrid {
  rows: SizedIcon[][];
  cardWidth?: number;
  cardHeight?: number;
  gap?: number;
  rowGap?: number;
  iconSize?: number;
  /** Card inner padding in px (default 10). */
  padding?: number;
  /** Centre icon and label inside each card. */
  centered?: boolean;
}

export interface CourseColumn {
  title: string;
  items: string[];
}

interface CourseSectionHead {
  eyebrow?: string;
  title: string;
  /** "md" = Outfit Black 48/56 instead of the default 55/60. */
  titleSize?: "md";
  subtitle?: string;
}

export type CourseLearn =
  | ({ kind: "cards" } & CourseSectionHead & CourseCardGrid)
  | ({ kind: "columns"; columns: CourseColumn[] } & CourseSectionHead);

export interface CourseHybridCard {
  icon: string;
  title: string;
  /** Small bold second line under the title, e.g. "Your AI Learning Assistant". */
  subtitle?: string;
  text: string;
}

export interface CourseHybrid {
  label: string;
  /** Heading lines; with accentLast the final line is pink ("AI Next"). */
  title: string[];
  accentLast?: boolean;
  lead: RichText;
  cards: CourseHybridCard[];
  foot: string;
  /** Wide layout: 250×240 cards, `perRow` per row (default: compact 230×205 cards, 3 per row). */
  wide?: boolean;
  perRow?: number;
}

/** Two-column block: photo on one side; eyebrow, title, copy, dot list and footnote on the other. */
export interface CourseFeature {
  image: ImageAsset;
  imageSide: "left" | "right";
  eyebrow?: string;
  title: string;
  titleWeight?: 700 | 900;
  /** Title colour (default: dark purple). */
  titleColor?: string;
  paragraphs?: RichText[];
  /** Gap between paragraphs in px (default 25). */
  paragraphGap?: number;
  list?: string[];
  footnote?: RichText;
}

export type CourseHandsOn =
  | ({ kind: "panel"; title?: string; subtitle: string } & CourseCardGrid)
  | { kind: "columns"; title: string; subtitle: string; columns: CourseColumn[] }
  | ({ kind: "feature" } & CourseFeature);

/** Vertical gaps between sections in design px; theme defaults live in CoursePage.module.css. */
export type CourseSpacingKey =
  | "overview"
  | "learn"
  | "hybrid"
  | "handsOn"
  | "feature"
  | "careers"
  | "audience"
  | "why"
  | "faq";

export interface CoursePageContent {
  slug: string;
  theme: StreamTheme;
  /** Stream URL this course belongs to, e.g. "/fashion-design". */
  streamHref: string;
  /** Full programme name; also sent with enrol enquiries. */
  name: string;
  metaDescription: string;
  hero: {
    title: string;
    /** Trailing words rendered in the dark accent colour. */
    highlight?: string;
    /** Bold line under the title. */
    tagline?: string;
    description?: string;
    /** Photo already cut to its final shape (transparent WebP where the design fades it). */
    image: ImageAsset;
    /** Photo box in design px: left on the 1440px frame, top from the hero's top edge. */
    imageBox: { left: number; top: number; width: number; height: number };
    /** Optional mask shape (SVG) over the photo, box in design px relative to imageBox. */
    mask?: { src: string; left: number; top: number; width: number; height: number };
    /** Hero band height (default 437). */
    height?: number;
    /** Distance from the hero top to the title (default 52). */
    contentTop?: number;
    /** Title max-width (default 679). */
    titleWidth?: number;
    /** Description max-width (default 545, or 600 under a tagline). */
    descriptionWidth?: number;
    /** Gaps above the tagline (24), description (10) and button (10) in px. */
    gaps?: { tagline?: number; description?: number; cta?: number };
    /** Override the hero CSS background (--hero-base + --hero-stops) with a flat colour. */
    heroBg?: string;
    /** CSS object-position for the hero image (default "center"). */
    imageObjectPosition?: string;
  };
  stats: CourseStat[];
  overview: {
    image: ImageAsset;
    title?: string;
    paragraphs: RichText[];
    paragraphGap?: number;
  };
  learn: CourseLearn;
  /** Omit for courses with no AI/hybrid learning section. */
  hybrid?: CourseHybrid;
  handsOn: CourseHandsOn;
  /** Extra two-column blocks between hands-on and portfolio (e.g. Industry Connect). */
  features?: CourseFeature[];
  portfolio?: CourseFeature;
  careers: {
    eyebrow?: string;
    title: string;
    subtitle: string;
    /** Centre the heading as well as the cards (digital layout). */
    centeredHead?: boolean;
  } & CourseCardGrid;
  audience: {
    title: string;
    subtitle?: string;
    items: string[];
    note?: string;
  };
  why: {
    title: string;
    subtitle?: string;
    image: ImageAsset;
    /** Rendered photo width in design px (default 427). */
    imageWidth?: number;
    items: RichText[];
    /** Vertically centre the text against the photo. */
    centered?: boolean;
    /** Gap between photo and text column, and left indent of the photo, in px. */
    gap?: number;
    indent?: number;
  };
  faqs: CourseFaq[];
  /** Line under the FAQ heading (only course 1's design has one). */
  faqLead?: string;
  /** Gap between dot-list items in px (default 24). */
  listGap?: number;
  spacing?: Partial<Record<CourseSpacingKey, number>>;
}
