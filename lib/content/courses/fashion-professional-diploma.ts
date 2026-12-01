import type { CoursePageContent } from "@/lib/types";
import { courseStats, fashionHybrid } from "./shared";

const img = "/images/courses/fashion-professional-diploma";
const icon = "/icons/courses/fashion";

/** Figma: "COURSE 2: PROFESSIONAL DIPLOMA" (422:5035). */
const fashionProfessionalDiploma: CoursePageContent = {
  slug: "professional-diploma-fashion-design",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Professional Diploma in Fashion Design",
  metaDescription:
    "A 6-month, 244-hour professional diploma in fashion design at Naturals ADFT: design principles, textiles, illustration, pattern making and garment construction through hands-on studio learning.",

  hero: {
    title: "Professional Diploma in",
    highlight: "Fashion Design",
    tagline: "Discover Your Design Language. Create Your Signature Style",
    description:
      "Build fashion design skills through hands-on studio learning, creative assignments and garment-making practice",
    image: { src: `${img}/hero-original.webp`, alt: "Model in a white shirt in front of a rail of colourful garments", width: 2000, height: 1143 },
    imageBox: { left: 605, top: -52, width: 948, height: 541 },
    descriptionWidth: 545,
    gaps: { tagline: 24, description: 10, cta: 46 },
  },

  stats: courseStats("244", "6", "Months", "Hybrid Learning"),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Designer pinning fabric on a dress form", width: 4096, height: 2731, frame: { width: 606, height: 545 } },
    title: "Where Creativity, Craftsmanship, and Technical Skill Meet",
    paragraphs: [
      "Fashion design brings together creativity, aesthetics and technical skill. The Professional Diploma in Fashion Design introduces learners to the fundamentals of fashion, from understanding design principles and textiles to developing illustrations, creating patterns and constructing garments.",
      "Through guided studio practice and practical assignments, learners gain the skills to develop original designs and understand the process of taking a concept towards a finished garment.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Skills That Take You From Studio to Industry",
    subtitle:
      "Explore the core techniques and creative disciplines that bring fashion ideas to life—from initial concepts to finished garments",
    centered: true,
    gap: 27,
    rowGap: 27,
    rows: [
      [
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "Design Fundamentals & Creative Studies" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Foundation in Fashion Studies" },
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Pattern Making & Garment Construction" },
      ],
      [
        { icon: "/icons/courses/skill-illustration.svg", label: "Fashion Illustration & Draping" },
        { icon: "/icons/courses/skill-textile.svg", label: "Textile & Fabric Science" },
        { icon: "/icons/courses/skill-surface.svg", label: "Luxury Surface Ornamentation" },
      ],
    ],
  },

  hybrid: fashionHybrid(
    "Learn through instructor-led sessions supported by our AI-powered LMS",
    "Explore digital learning tools that complement your design process and creative development.",
    [
      { icon: "/icons/courses/ai/curio.svg", title: "CURIO", text: "Get on-demand learning support and guidance." },
      {
        icon: "/icons/courses/ai/activity-books.svg",
        title: "Activity Books:",
        text: "Practice concepts through structured exercises and assignments.",
      },
      {
        icon: "/icons/courses/ai/ai-powered-lms.svg",
        title: "AI-Powered LMS",
        text: "Access learning resources, practice materials and assignments anytime, anywhere.",
      },
    ],
  ),

  handsOn: {
    kind: "panel",
    subtitle: "Develop practical skills through",
    rows: [
      [
        { icon: `${icon}/project-fashion-sketching-and-illustration.svg`, label: "Fashion sketching and illustration" },
        { icon: `${icon}/project-fabric-and-textile-exploration.svg`, label: "Fabric and textile exploration" },
        { icon: `${icon}/project-pattern-drafting-and-garment-construction.svg`, label: "Pattern drafting and garment construction." },
        { icon: `${icon}/project-draping-and-couture-techniques.svg`, label: "Draping and couture techniques." },
      ],
      [
        { icon: `${icon}/project-surface-ornamentation-techniques.svg`, label: "Surface ornamentation techniques" },
        { icon: `${icon}/project-design-development-exercises.svg`, label: "Design development exercises" },
        { icon: `${icon}/project-mini-fashion-collection-projects.svg`, label: "Mini fashion collection projects" },
      ],
    ],
  },

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-1-original.webp`, alt: "Fabric swatches and fashion sketches on a clipboard", width: 4096, height: 2731, frame: { width: 606, height: 545 } },
    eyebrow: "Portfolio Development",
    title: "Make Your Work Speak for You",
    titleWeight: 900,
    paragraphs: [
      "Build a portfolio of illustrations, design concepts, textile experiments and completed garment projects. Present your work to demonstrate your growing design capabilities and individual creative style.",
    ],
  },

  careers: {
    title: "Career Opportunities",
    subtitle: "Potential career pathways include",
    cardWidth: 289,
    cardHeight: 107,
    padding: 14,
    rows: [
      [
        { icon: `${icon}/career-fashion-design-assistant.svg`, label: "Fashion Design Assistant" },
        { icon: `${icon}/career-junior-fashion-designer.svg`, label: "Junior Fashion Designer" },
        { icon: `${icon}/career-apparel-design-assistant.svg`, label: "Apparel Design Assistant" },
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Fashion Illustrator" },
      ],
      [
        { icon: `${icon}/career-pattern-making-assistant.svg`, label: "Pattern Making Assistant" },
        { icon: `${icon}/career-garment-construction-assistant.svg`, label: "Garment Construction Assistant" },
        { icon: `${icon}/career-fashion-stylist.svg`, label: "Fashion Stylist" },
        { icon: `${icon}/career-fashion-entrepreneur.svg`, label: "Fashion Entrepreneur" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Beginners interested in fashion design",
      "Students looking for practical fashion training",
      "Creative individuals passionate about clothing and textiles",
      "Aspiring designers interested in apparel creation",
      "Individuals planning to explore fashion entrepreneurship",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, -0.0005, 0.9833, 0.8358] },
    items: [
      "Structured fashion design curriculum",
      "Practical studio-based learning",
      "AI-powered hybrid learning support",
      "Activity books and guided assignments",
      "Hands-on garment creation",
      "Portfolio-oriented learning",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Professional Diploma runs for 6 months and includes 244 learning hours: 75% practical and 25% theory.",
    },
    {
      question: "Is prior fashion design experience required?",
      answer:
        "No. The programme starts with design fundamentals and foundation fashion studies, so beginners interested in fashion design are welcome.",
    },
    {
      question: "Will I learn pattern making and garment construction?",
      answer:
        "Yes. Pattern making and garment construction is a core module, and you practise pattern drafting, draping and garment construction in studio projects.",
    },
    {
      question: "Does the program include practical projects?",
      answer:
        "Yes. You work on fashion sketching, fabric and textile exploration, pattern drafting, draping, surface ornamentation, design development exercises and mini fashion collection projects.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. You build a portfolio of illustrations, design concepts, textile experiments and completed garment projects that shows your growing design capabilities and creative style.",
    },
    {
      question: "What can I do after completing the program?",
      answer:
        "You can explore roles such as fashion design assistant, junior fashion designer, apparel design assistant, fashion illustrator, pattern making assistant, garment construction assistant, fashion stylist or fashion entrepreneur.",
    },
  ],
};

export default fashionProfessionalDiploma;
