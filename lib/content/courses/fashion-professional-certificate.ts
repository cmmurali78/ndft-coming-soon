import type { CoursePageContent } from "@/lib/types";
import { courseStats, fashionHybrid } from "./shared";

const img = "/images/courses/fashion-professional-certificate";
const icon = "/icons/courses/fashion";

/** Figma: "COURSE 3: PROFESSIONAL CERTIFICATE" (422:5623). */
const fashionProfessionalCertificate: CoursePageContent = {
  slug: "professional-certificate-apparel-design",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Professional Certificate in Apparel Design",
  metaDescription:
    "A 3-month, 122-hour professional certificate in apparel design at Naturals ADFT: fashion illustration, textiles, pattern making and garment construction for beginners.",

  hero: {
    title: "Professional Certificate in Apparel Design",
    tagline: "Learn the Craft of Turning Fabric into Fashion",
    description:
      "Build a strong foundation in apparel design through focused, practical learning. Discover the essentials of illustration, pattern making, textiles and garment construction",
    image: { src: `${img}/hero-original.webp`, alt: "Hoodie mock-up on a hanger", width: 2000, height: 1333 },
    imageBox: { left: 754, top: 0, width: 690, height: 460 },
    contentTop: 81,
    titleWidth: 712,
    descriptionWidth: 545,
    gaps: { tagline: 8, description: 6, cta: 18 },
  },

  stats: courseStats("122", "3", "Months", "Hybrid Learning"),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Apparel design student at work in the studio", width: 4096, height: 2731, frame: { width: 606, height: 545 } },
    title: "Every garment begins with an idea, a design and an understanding of how it comes together",
    paragraphs: [
      "The Professional Certificate in Apparel Design introduces learners to the essential principles and techniques involved in apparel creation. Through guided exercises and practical assignments, learners develop foundational skills in fashion illustration, textiles, pattern making and garment construction.",
      "Designed for beginners, this program offers a focused introduction to the creative and technical aspects of apparel design.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Understand the Essentials of Apparel Creation",
    subtitle:
      "Explore the core techniques and creative disciplines that bring fashion ideas to life—from initial concepts to finished garments.",
    centered: true,
    gap: 27,
    rows: [
      [
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Pattern Making & Garment Construction" },
        { icon: "/icons/courses/skill-illustration.svg", label: "Fashion Illustration & Draping" },
        { icon: "/icons/courses/skill-textile.svg", label: "Textile & Fabric Science" },
      ],
    ],
  },

  hybrid: fashionHybrid(
    "Learn through guided sessions and flexible digital learning support",
    "Use digital learning tools to support your learning journey while developing your own creative thinking and design skills",
    [
      { icon: "/icons/courses/ai/curio.svg", title: "CURIO", text: "Get assistance and guidance as you progress through the program" },
      {
        icon: "/icons/courses/ai/activity-books.svg",
        title: "Activity Books:",
        text: "Strengthen your understanding through structured exercises and practical activities",
      },
      {
        icon: "/icons/courses/ai/ai-powered-lms.svg",
        title: "AI-Powered LMS",
        text: "Access learning resources, assignments and practice materials anytime, anywhere",
      },
    ],
  ),

  handsOn: {
    kind: "panel",
    subtitle: "Gain practical exposure through",
    rows: [
      [
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Basic fashion sketching and illustration" },
        { icon: `${icon}/project-fabric-and-textile-exploration.svg`, label: "Fabric identification and textile exploration" },
        { icon: `${icon}/project-pattern-drafting-and-garment-construction.svg`, label: "Pattern drafting exercises" },
      ],
      [
        { icon: `${icon}/project-basic-garment-construction.svg`, label: "Basic garment construction" },
        { icon: `${icon}/project-draping-and-couture-techniques.svg`, label: "Draping and couture techniques" },
        { icon: `${icon}/project-mini-fashion-collection-projects.svg`, label: "Mini apparel design projects" },
      ],
    ],
  },

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-1-original.webp`, alt: "Sketchbook, fabric swatches and sewing tools on a worktable", width: 4096, height: 2731, frame: { width: 606, height: 545 } },
    eyebrow: "Mini Portfolio Development",
    title: "Make Your Work Speak for You",
    titleWeight: 900,
    paragraphs: [
      "Apply your learning through a mini portfolio featuring design sketches, fabric studies, pattern-making exercises and garment projects. Showcase your understanding of the fundamentals of apparel design",
    ],
  },

  careers: {
    title: "Career Opportunities",
    subtitle: "Potential entry-level pathways include",
    cardWidth: 280,
    cardHeight: 107,
    padding: 14,
    rows: [
      [
        { icon: `${icon}/career-apparel-design-assistant.svg`, label: "Apparel Design Assistant" },
        { icon: `${icon}/career-junior-fashion-designer.svg`, label: "Garment Production Assistant" },
        { icon: `${icon}/career-pattern-making-assistant-2.svg`, label: "Pattern Making Assistant" },
        { icon: `${icon}/career-fashion-design-assistant.svg`, label: "Fashion Design Trainee" },
      ],
      [
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Fashion Illustration Assistant" },
        { icon: `${icon}/career-fashion-entrepreneur-2.svg`, label: "Fashion Entrepreneur" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Beginners interested in fashion design",
      "Students exploring fashion as a career",
      "Individuals interested in garment creation",
      "Creative learners who want to understand clothing construction",
      "Aspiring entrepreneurs exploring apparel businesses",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, -0.0005, 0.9833, 0.8358] },
    items: [
      "Beginner-friendly curriculum",
      "Hands-on garment learning",
      "Structured activity books",
      "AI-powered learning support",
      "Instructor-led learning with LMS access",
      "Practical exercises and mini portfolio development",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Professional Certificate runs for 3 months and includes 122 learning hours: 85% practical and 15% theory.",
    },
    {
      question: "Is this programme suitable for beginners?",
      answer:
        "Yes. It is designed for beginners and offers a focused introduction to the creative and technical aspects of apparel design.",
    },
    {
      question: "Will I learn garment construction?",
      answer:
        "Yes. Pattern making and garment construction is a core module, with pattern drafting exercises, basic garment construction and draping in the studio.",
    },
    {
      question: "Does the programme include practical learning?",
      answer:
        "Yes. You gain practical exposure through fashion sketching, fabric identification, pattern drafting, garment construction, draping and mini apparel design projects.",
    },
    {
      question: "Will I create a portfolio?",
      answer:
        "Yes. You build a mini portfolio of design sketches, fabric studies, pattern-making exercises and garment projects.",
    },
    {
      question: "What can I pursue after completing the programme?",
      answer:
        "Entry-level pathways include apparel design assistant, garment production assistant, pattern making assistant, fashion design trainee, fashion illustration assistant or starting your own apparel business.",
    },
  ],
};

export default fashionProfessionalCertificate;
