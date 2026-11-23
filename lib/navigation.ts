export type StreamColor = "pink" | "yellow" | "blue";

export interface CourseLink {
  label: string;
  tagline: string;
  href: string;
}

export interface StreamLink {
  label: string;
  footerLabel: string;
  streamLabel: string;
  href: string;
  color: StreamColor;
  /** Courses listed in the header dropdown for this stream (Figma: Fashion & Costume header). */
  courses?: CourseLink[];
}

/** Fashion courses: one entry per course page (titles and taglines from each course's Figma hero). */
const fashionCourses: CourseLink[] = [
  {
    label: "Advanced Diploma in Fashion & Costume Design with AI",
    tagline: "From Sketch to runway, with the power of AI",
    href: "/fashion-design/advanced-diploma-fashion-costume-design-ai",
  },
  {
    label: "Professional Diploma in Fashion Design",
    tagline: "Discover Your Design Language. Create Your Signature Style",
    href: "/fashion-design/professional-diploma-fashion-design",
  },
  {
    label: "Professional Certificate in Apparel Design",
    tagline: "Learn the Craft of Turning Fabric into Fashion",
    href: "/fashion-design/professional-certificate-apparel-design",
  },
];

/** Course titles and taglines come from each course's Figma page hero. */
const interiorCourses: CourseLink[] = [
  {
    label: "Advanced Diploma in Interior & Spatial Design with AI",
    tagline: "From Design Thinking to Becoming an Interior Design Pro",
    href: "/interior-spatial/advanced-diploma-interior-spatial-design-ai",
  },
  {
    label: "Professional Diploma in Interior Design & Space Planning",
    tagline: "Imagine Spaces. Master Design. Shape Experiences.",
    href: "/interior-spatial/professional-diploma-interior-design-space-planning",
  },
];

const digitalCourses: CourseLink[] = [
  {
    label: "Advanced Diploma in Visual Design & Digital Media with AI",
    tagline: "From Creative Thinking to Digital Design Excellence",
    href: "/digital-design/advanced-diploma-visual-design-digital-media-ai",
  },
  {
    label: "Professional Diploma in AI-Powered Graphic Design & Digital Content Creation",
    tagline: "Think Creatively. Design Visually. Create Digitally.",
    href: "/digital-design/professional-diploma-graphic-design-digital-content",
  },
  {
    label: "Professional Certification in UI Design",
    tagline: "Design Interfaces. Create Experiences. Shape Digital Products.",
    href: "/digital-design/professional-certification-ui-design",
  },
  {
    label: "Professional Certification in VFX & Motion Graphics",
    tagline: "Bring Ideas to Life Through Motion & Visual Storytelling",
    href: "/digital-design/professional-certification-vfx-motion-graphics",
  },
];

export const streamLinks: StreamLink[] = [
  { label: "Fashion Design", footerLabel: "Fashion & Costume Design", streamLabel: "Fashion Design Stream", href: "/fashion-design", color: "pink", courses: fashionCourses },
  { label: "Interior & Spatial", footerLabel: "Interior & Spatial Design", streamLabel: "Interior & Spatial Design", href: "/interior-spatial", color: "yellow", courses: interiorCourses },
  { label: "Digital Design", footerLabel: "Digital & Creative Media", streamLabel: "Digital Design & Media", href: "/digital-design", color: "blue", courses: digitalCourses },
];

export const streamColorVar: Record<StreamColor, string> = {
  pink: "var(--pink)",
  yellow: "var(--yellow)",
  blue: "var(--blue)",
};

/** True on a stream page or one of its course pages (e.g. /fashion-design/<course>). */
export function isInStream(pathname: string | null, href: string): boolean {
  return !!pathname && (pathname === href || pathname.startsWith(`${href}/`));
}

/** Stream and course pages carry an enrolment form; everywhere else "Apply" leads to the home CTA. */
export function applyHref(pathname: string | null): string {
  const hasEnrolForm = streamLinks.some((link) => isInStream(pathname, link.href));
  return hasEnrolForm ? "#enrol" : "/#section-cta";
}
