import type { CoursePageContent } from "@/lib/types";
import { aiCardText, courseStats, creativeHybrid } from "./shared";

const img = "/images/courses/digital-ui-design";
const icon = "/icons/courses/digital";

/** Figma: "Design COURSE 3: 3 Month" (474:15905). */
const digitalUiDesign: CoursePageContent = {
  slug: "professional-certification-ui-design",
  theme: "digital",
  streamHref: "/digital-design",
  name: "Professional Certification in UI Design",
  metaDescription:
    "A 3-month professional certification in UI design at Naturals ADFT: web design principles, wireframing, prototyping, design systems and AI-enabled design tools.",

  hero: {
    title: "Professional Certification in UI Design",
    tagline: "Design Interfaces. Create Experiences. Shape Digital Products.",
    description:
      "Learn to create intuitive and visually engaging digital experiences through interface design, wireframing, prototyping and AI-enabled design tools",
    image: { src: `${img}/hero-original.webp`, alt: "Mobile app and website interface designs", width: 2000, height: 1334, flipX: true },
    imageBox: { left: 483, top: -32, width: 973, height: 649 },
    height: 533,
    contentTop: 96,
    titleWidth: 465,
    gaps: { tagline: 22, description: 10, cta: 30 },
  },

  stats: courseStats("520", "3", "Months", "AI-Enabled Design Tools", 214),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Designer sketching app wireframes on paper", width: 3002, height: 2001, frame: { width: 606, height: 545 } },
    paragraphGap: 16,
    paragraphs: [
      "Great digital experiences begin with thoughtful design. Creating intuitive interfaces requires an understanding of visual hierarchy, user interaction and digital product design.",
      "The Naturals ADFT Professional Certification in UI Design is a three-month programme designed to develop essential interface design and digital product design skills.",
      "Explore web design principles, UI components, layout composition, navigation systems, design consistency and accessibility fundamentals.",
      "Learn to create website layouts, develop wireframes, structure user flows, design responsive interfaces and build interactive prototypes using industry-relevant design tools. Through practical assignments and AI-enabled design platforms, develop the skills to create engaging digital interfaces and build a portfolio of UI design projects.",
    ],
  },

  learn: {
    kind: "cards",
    title: "What You Will Learn",
    titleSize: "md",
    centered: true,
    cardWidth: 293,
    iconSize: 64,
    rows: [
      [
        { icon: `${icon}/skill-web-design-principles.svg`, label: "Web Design Principles" },
        { icon: `${icon}/skill-layout-composition.svg`, label: "Layout & Composition", size: [58, 58] },
        { icon: `${icon}/skill-ui-components-visual-hierarchy.svg`, label: "UI Components & Visual Hierarchy", size: [58, 58] },
        { icon: `${icon}/skill-user-interaction-principles.svg`, label: "User Interaction Principles", size: [50, 50] },
      ],
      [
        { icon: `${icon}/skill-mobile-first-design.svg`, label: "Mobile-First Design", size: [58, 58] },
        { icon: `${icon}/skill-navigation-systems.svg`, label: "Navigation Systems", size: [58, 58] },
        { icon: `${icon}/skill-design-systems-consistency.svg`, label: "Design Systems & Consistency", size: [58, 58] },
        { icon: `${icon}/skill-accessibility-fundamentals.svg`, label: "Accessibility Fundamentals", size: [58, 58] },
      ],
      [
        { icon: `${icon}/skill-user-flows-screen-structure.svg`, label: "User Flows & Screen Structure", size: [58, 58] },
        { icon: `${icon}/skill-prototyping-design-handoff.svg`, label: "Prototyping & Design Handoff", size: [58, 58] },
      ],
    ],
  },

  hybrid: creativeHybrid([
    { icon: "/icons/courses/ai/ai-for-creators-4.svg", title: "AI for Creators", subtitle: "6-Hour Foundation Module", text: aiCardText.aiForCreators },
    { icon: "/icons/courses/ai/curio-2.svg", title: "CURIO", subtitle: "Your AI Learning Assistant", text: aiCardText.curio },
    { icon: "/icons/courses/ai/practice-handbooks-2.svg", title: "Practice Handbooks", text: aiCardText.handbooks },
    { icon: "/icons/courses/ai/ai-powered-lms-2.svg", title: "AI-Powered LMS", text: aiCardText.lms },
    { icon: "/icons/courses/ai/ai-assisted-creative-tools-2.svg", title: "AI-Assisted Creative Tools", text: aiCardText.creativeTools },
  ]),

  handsOn: {
    kind: "feature",
    imageSide: "left",
    image: { src: `${img}/split-1-original.webp`, alt: "UI designer reviewing app screens on a laptop", width: 4096, height: 1549, frame: { width: 606, height: 545 } },
    title: "Hands-on Learning & Projects",
    titleWeight: 900,
    paragraphs: ["Apply your learning through practical UI design assignments:"],
    list: [
      "Website Structure & Page Hierarchy",
      "Wireframes & Sitemap Creation",
      "Grid Systems & Spacing",
      "Responsive Website Design",
      "Landing Page Design",
      "Website Mockup Creation",
      "Design System Development",
      "Digital Application Design",
    ],
  },

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-2-original.webp`, alt: "Interface sketches and screens laid out on a desk", width: 4096, height: 1549, frame: { width: 606, height: 684 }, crop: [0.0164, 0, 0.335, 1] },
    title: "Portfolio Development",
    titleWeight: 900,
    paragraphs: [
      "Build a portfolio demonstrating your ability to design intuitive and visually engaging digital interfaces.\nYour portfolio can include:",
    ],
    list: [
      "Website Mockups",
      "UI Screen Designs",
      "Wireframes & Sitemaps",
      "Responsive Website Layouts",
      "Landing Page Designs",
      "Design Systems",
      "Interactive Prototypes",
      "Digital Application Concepts",
    ],
    footnote:
      "Through practical assignments, develop a collection of digital design outputs that showcases your interface design and prototyping capabilities",
  },

  careers: {
    title: "Career Opportunities",
    subtitle: "Potential entry-level career pathways include:",
    centeredHead: true,
    centered: true,
    cardWidth: 280,
    cardHeight: 126,
    padding: 14,
    iconSize: 58,
    rows: [
      [
        { icon: `${icon}/career-graphic-designer-2.svg`, label: "Graphic Designer" },
        { icon: `${icon}/career-junior-graphic-designer.svg`, label: "Junior Graphic Designer" },
        { icon: `${icon}/career-brand-identity-designer-2.svg`, label: "Brand Identity Designer" },
      ],
      [
        { icon: `${icon}/career-web-graphic-designer.svg`, label: "Web Graphic Designer" },
        { icon: `${icon}/career-creative-design-entrepreneur.svg`, label: "Creative Design Entrepreneur", size: [50, 50] },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Beginners interested in UI and digital product design",
      "Students passionate about website and interface design",
      "Creative individuals interested in digital experiences",
      "Aspiring UI designers looking to develop practical skills",
      "Individuals interested in AI-enabled design tools",
      "Graphic designers looking to expand into digital interface design",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e8c99572.webp", alt: "Designer reviewing interface layouts", width: 4096, height: 2732, frame: { width: 427, height: 608 }, crop: [0.2485, 0.0825, 0.4514, 0.8358] },
    centered: true,
    gap: 40,
    indent: 49,
    items: [
      "**Practical Design Learning:** Develop interface design skills through structured assignments and hands-on projects",
      "**Industry-Relevant Tools:** Gain exposure to Figma, Uizard and other digital design platforms",
      "**AI-Enabled Learning:** Explore AI features that support interface design and digital product development",
      "**Design-to-Prototype Approach:** Progress from website structures and wireframes to interface mockups and prototypes",
      "**Portfolio Development:** Showcase your capabilities through completed UI design projects",
      "**Integrated Learning Support:** Strengthen your learning through guided activities and digital learning resources",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Professional Certification in UI Design is a three-month programme.",
    },
    {
      question: "Do I need prior experience in UI design?",
      answer:
        "No. The programme is designed for beginners interested in UI and digital product design, and starts with web design principles and layout fundamentals.",
    },
    {
      question: "Which software will I learn?",
      answer: "You gain exposure to Figma, Uizard and other digital design platforms.",
    },
    {
      question: "Will I learn AI-assisted UI design?",
      answer:
        "Yes. Every learner begins with AI for Creators, a 6-hour foundation module, and explores AI features that support interface design and digital product development.",
    },
    {
      question: "Will I work on practical projects?",
      answer:
        "Yes. You work on website structures, wireframes and sitemaps, grid systems, responsive website and landing page designs, mockups, design systems and digital application design.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. Your portfolio can include website mockups, UI screens, wireframes, responsive layouts, landing pages, design systems, interactive prototypes and application concepts.",
    },
  ],
};

export default digitalUiDesign;
