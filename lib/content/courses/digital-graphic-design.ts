import type { CoursePageContent } from "@/lib/types";
import { aiCardText, courseStats, creativeHybrid } from "./shared";

const img = "/images/courses/digital-graphic-design";
const icon = "/icons/courses/digital";

/** Figma: "Design COURSE 2: 6 Month" (474:15221). */
const digitalGraphicDesign: CoursePageContent = {
  slug: "professional-diploma-graphic-design-digital-content",
  theme: "digital",
  streamHref: "/digital-design",
  name: "Professional Diploma in AI-Powered Graphic Design & Digital Content Creation",
  metaDescription:
    "A 6-month professional diploma in AI-powered graphic design and digital content creation at Naturals ADFT: branding, packaging, publication design, social media and digital content.",

  hero: {
    title: "Professional Diploma in\nAI-Powered Graphic Design & Digital Content Creation",
    tagline: "Think Creatively. Design Visually. Create Digitally.",
    description:
      "Turn creative ideas into compelling designs. Learn graphic design, branding, packaging, publication design and digital content creation with AI-enabled tools",
    image: { src: `${img}/hero-original.webp`, alt: "Graphic design studio desk with a laptop, sketches and colour swatches", width: 2400, height: 1601 },
    imageBox: { left: 617, top: -36, width: 969, height: 647 },
    height: 533,
    contentTop: 74,
    titleWidth: 830,
    gaps: { tagline: 23, description: 12, cta: 36 },
  },

  stats: courseStats("520", "6", "Months", "AI-Enabled Creative Workflows", 214),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Designer sketching ideas in a notebook", width: 3000, height: 2000, frame: { width: 606, height: 545 } },
    paragraphGap: 16,
    paragraphs: [
      "Great design begins with an idea. Transforming that idea into meaningful visual communication requires creativity, design principles and the ability to use digital tools effectively.",
      "The Naturals ADFT Professional Diploma in AI-Powered Graphic Design & Digital Content Creation is a six-month programme designed to develop essential creative, visual communication and digital content production skills.",
      "Explore the fundamentals of communication design, colour theory, typography, composition, branding, packaging, publication design and digital content creation.",
      "Learn to translate creative briefs into visual concepts, develop brand identities, design engaging social media creatives, create publication layouts and produce digital assets for multiple platforms.",
      "Gain hands-on experience with industry-relevant creative software and emerging AI-enabled tools. Through structured assignments and practical design activities, develop the ability to create compelling visual content and build a portfolio of creative work.",
    ],
  },

  learn: {
    kind: "columns",
    eyebrow: "What You Will Learn",
    title: "Explore the essential disciplines of Visual Communication and Digital Design",
    titleSize: "md",
    columns: [
      {
        title: "Design Fundamentals",
        items: [
          "Fundamentals of Communication Design",
          "Colour Theory & Psychology",
          "Typography & Font Pairing",
          "Design Principles – Composition, Hierarchy, Balance & Alignment",
          "Understanding Client Briefs & Design Workflows",
        ],
      },
      {
        title: "Graphic Design & Branding",
        items: [
          "Logo & Branding Design",
          "Brand Identity Development",
          "Packaging Design",
          "Social Media Creatives",
          "Book Layout & Publication Design",
          "Web Asset Creation",
        ],
      },
      {
        title: "Digital Content Creation",
        items: [
          "Copywriting for Visual Content",
          "Content Strategy & Planning",
          "Social Media Formats & Platform Design",
          "Personal Branding",
          "Digital Content Development",
          "Visual Communication for Digital Platforms",
        ],
      },
    ],
  },

  hybrid: creativeHybrid([
    { icon: "/icons/courses/ai/ai-for-creators-3.svg", title: "AI for Creators", subtitle: "6-Hour Foundation Module", text: aiCardText.aiForCreators },
    { icon: "/icons/courses/ai/curio-2.svg", title: "CURIO", subtitle: "Your AI Learning Assistant", text: aiCardText.curio },
    { icon: "/icons/courses/ai/practice-handbooks-2.svg", title: "Practice Handbooks", text: aiCardText.handbooks },
    { icon: "/icons/courses/ai/ai-powered-lms-2.svg", title: "AI-Powered LMS", text: aiCardText.lms },
    { icon: "/icons/courses/ai/ai-assisted-creative-tools.svg", title: "AI-Assisted Creative Tools", text: aiCardText.creativeTools },
  ]),

  handsOn: {
    kind: "columns",
    title: "Hands-on Learning & Creative Projects",
    subtitle:
      "Apply your learning through practical assignments and design activities that reflect real-world creative requirements",
    columns: [
      {
        title: "Graphic Design & Branding",
        items: [
          "Colour Theory & Typography Exercises",
          "Logo Design & Brand Identity Development",
          "Branding Guide Creation",
          "Product Packaging Design",
          "Social Media Campaign Creatives",
          "Book Layout & Publication Design",
          "Web Asset Creation",
        ],
      },
      {
        title: "Digital Content Creation",
        items: [
          "Visual Content Development",
          "Copywriting for Digital Platforms",
          "Content Strategy & Planning",
          "Social Media Content Creation",
          "Personal Branding & Digital Communication",
        ],
      },
      {
        title: "AI-Assisted Creative Activities",
        items: [
          "AI-Assisted Design Exploration",
          "Creative Ideation Using AI Tools",
          "AI-Enabled Visual Content Creation.\nDigital Content Enhancement",
        ],
      },
    ],
  },

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-1-original.webp`, alt: "Brand identity mock-ups and printed design work", width: 4096, height: 2731, frame: { width: 606, height: 726 }, crop: [0.3227, 0.0486, 0.5295, 0.9514] },
    title: "Portfolio Development",
    titleWeight: 900,
    paragraphs: [
      "Develop a portfolio that demonstrates your ability to transform creative ideas into effective visual communication and digital content.\nYour portfolio can include:",
    ],
    list: [
      "Logo Designs & Brand Identity Concepts",
      "Branding Guides",
      "Product Packaging Designs",
      "Social Media Campaign Creatives",
      "Book Layouts & Publication Designs",
      "Website & Digital Assets",
      "Digital Content & Personal Branding Projects",
      "AI-Assisted Creative Outputs",
    ],
    footnote:
      "Through structured assignments and practical projects, build a collection of creative outputs that showcases your visual design skills, creative thinking and digital capabilities",
  },

  careers: {
    title: "Career Opportunities",
    subtitle:
      "Develop the foundational skills required to explore opportunities across graphic design, branding, visual communication and digital content creation. Potential entry-level career pathways include:",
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
        { icon: `${icon}/career-packaging-designer-2.svg`, label: "Packaging Designer" },
      ],
      [
        { icon: `${icon}/career-visual-communication-designer-2.svg`, label: "Visual Communication Designer" },
        { icon: `${icon}/career-digital-content-designer-2.svg`, label: "Digital Content Designer" },
        { icon: `${icon}/career-social-media-creative-designer-2.svg`, label: "Social Media Creative Designer" },
        { icon: `${icon}/career-publication-design-assistant.svg`, label: "Publication Design Assistant" },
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
      "Beginners interested in graphic design and visual communication",
      "Students passionate about art, creativity and digital media",
      "Aspiring graphic designers and brand identity designers",
      "Individuals interested in social media and digital content creation",
      "Creative enthusiasts looking to develop professional design skills",
      "Aspiring entrepreneurs interested in branding and digital communication",
      "Individuals interested in exploring AI-enabled creative tools",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-8437a16a.webp", alt: "Designer working at a desk with a monitor", width: 4096, height: 2731, frame: { width: 458, height: 680 }, crop: [0.1311, 0.0511, 0.4481, 0.9348] },
    imageWidth: 458,
    centered: true,
    gap: 29,
    indent: 29,
    items: [
      "**Strong Design Foundations:** Develop essential knowledge of colour, typography, composition and visual communication",
      "**Practical Design Learning:** Apply concepts through structured creative assignments and hands-on activities",
      "**AI-Enabled Creative Education:** Explore emerging AI tools and their applications in graphic design and content creation",
      "**Industry-Relevant Software:** Gain practical exposure to Adobe Creative Cloud, Canva and digital content creation platforms",
      "**Multi-Disciplinary Exposure:** Develop capabilities across branding, packaging, publication design and digital media",
      "**Integrated Learning Support:** Access learning resources, practice handbooks and AI-powered learning assistance",
      "**Portfolio Development:** Showcase your creative capabilities through completed design assignments and projects",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Professional Diploma is a six-month programme.",
    },
    {
      question: "Do I need prior experience in graphic design?",
      answer:
        "No. The programme starts with design fundamentals such as communication design, colour theory and typography, so beginners are welcome.",
    },
    {
      question: "Which software will I learn?",
      answer:
        "You gain practical exposure to Adobe Creative Cloud, Canva and digital content creation platforms, along with AI tools such as Adobe Firefly.",
    },
    {
      question: "Will I learn AI-powered graphic design?",
      answer:
        "Yes. Every learner begins with AI for Creators, a 6-hour foundation module, and uses AI-assisted tools for design exploration, creative ideation and visual content creation.",
    },
    {
      question: "Will I work on practical design projects?",
      answer:
        "Yes. You create logos, brand identities and branding guides, product packaging, social media campaigns, publication layouts, web assets and digital content.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. Your portfolio can include brand identity concepts, branding guides, packaging, social media creatives, publication designs, web assets and AI-assisted creative outputs.",
    },
    {
      question: "Can I pursue a career in digital design after completing the programme?",
      answer:
        "Yes. Entry-level pathways include graphic designer, brand identity designer, packaging designer, digital content designer, social media creative designer, publication design assistant and web graphic designer.",
    },
  ],
};

export default digitalGraphicDesign;
