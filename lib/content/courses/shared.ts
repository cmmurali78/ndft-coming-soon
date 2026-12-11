import type { CourseHybrid, CourseHybridCard, CourseStat } from "@/lib/types";

/** Stat icons are the same white glyphs on every course. */
export function courseStats(
  hours: string,
  duration: string,
  unit: string,
  highlight: string,
  textWidth?: number,
  highlightIcon = "/icons/courses/stat-ai.svg",
): CourseStat[] {
  return [
    { icon: "/icons/courses/stat-hours.svg", size: [48, 48], label: "Learning Hours", value: hours },
    { icon: "/icons/courses/stat-duration.svg", size: [48, 48], label: "Duration", value: duration, unit },
    { icon: highlightIcon, size: [57, 57], value: highlight, text: true, textWidth },
  ];
}

const conceptFirst = { title: ["Concept First.", "AI Next"], accentLast: true };

const aiForCreatorsLead =
  "Build strong creative foundations before embracing AI. Every learner begins with **AI for Creators – a 6-hour self-paced foundation module**";

const ecosystemFoot =
  "Experience instructor-led learning supported by an AI-powered LMS and an integrated digital learning ecosystem";

/** Compact 3-card block used by the fashion courses (copy differs per course). */
export function fashionHybrid(lead: string, foot: string, cards: CourseHybridCard[]): CourseHybrid {
  return { label: "AI-Integrated Hybrid Learning", ...conceptFirst, lead, cards, foot };
}

/** Interior courses and the digital advanced diploma: "Concept First. AI Next" with four wide cards. */
export function foundationHybrid(label: string, cards: CourseHybridCard[]): CourseHybrid {
  return {
    label,
    ...conceptFirst,
    lead: `${aiForCreatorsLead} designed to introduce the possibilities of AI in creative thinking, design exploration and content creation`,
    cards,
    foot: ecosystemFoot,
    wide: true,
  };
}

/** Digital professional programmes: "Think Creatively…" with five cards (3 + 2). */
export function creativeHybrid(cards: CourseHybridCard[]): CourseHybrid {
  return {
    label: "AI-INTEGRATED CREATIVE LEARNING",
    title: ["Think Creatively.", "Design Intelligently.", "Create with AI."],
    lead: `${aiForCreatorsLead}, introducing the possibilities of AI in creative thinking, design exploration and content creation.`,
    cards,
    foot: ecosystemFoot,
    wide: true,
    perRow: 3,
  };
}

export const aiCardText = {
  aiForCreators: "Understand how AI can enhance creative thinking, ideation and design workflows",
  curio: "Get on-demand learning support, guidance and assistance throughout your programme",
  handbooks: "Strengthen design concepts through structured exercises, practical assignments and guided activities",
  lms: "Access learning resources, practice materials and assignments anytime, anywhere",
  creativeTools: "Explore Adobe Firefly and AI-enabled content creation platforms to enhance your creative workflows",
};
