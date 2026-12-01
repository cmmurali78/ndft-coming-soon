import type { CoursePageContent } from "@/lib/types";
import { fashionHybrid } from "./shared";

const img = "/images/courses/fashion-advanced";

const fashionAdvanced: CoursePageContent = {
  slug: "advanced-diploma-fashion-costume-design-ai",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Advanced Diploma in Fashion & Costume Design with AI",
  metaDescription:
    "A 1-year, 452-hour advanced diploma in fashion and costume design with AI-integrated, studio-driven learning at Naturals ADFT.",

  hero: {
    title: "Advanced Diploma in Fashion & Costume Design",
    highlight: "with AI",
    description:
      "From your first sketch to a fully realised fashion collection, develop creative confidence, technical expertise and contemporary design skills through studio-driven, hands-on learning.",
    image: { src: `${img}/hero-original.webp`, alt: "Embroidered jackets displayed on dress forms", width: 2000, height: 874, crop: [0.318, 0, 0.682, 1] },
    imageBox: { left: 673, top: -19, width: 735, height: 471 },
    // Figma clips this photo with a polygon mask ("Mask group" 422:4723).
    mask: { src: `${img}/hero-mask.svg`, left: -70, top: -70, width: 825.763, height: 673.717 },
  },

  stats: [
    { icon: "/icons/courses/stat-hours.svg", size: [48, 48], label: "Learning Hours", value: "452" },
    { icon: "/icons/courses/stat-duration.svg", size: [48, 48], label: "Duration", value: "1", unit: "Year" },
    { icon: "/icons/courses/stat-ai.svg", size: [57, 57], value: "AI-Integrated Learning", text: true },
  ],

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Fashion students cutting fabric on a studio table", width: 4096, height: 2692, frame: { width: 606, height: 545 } },
    title: "Fashion is a blend of creativity, culture, craftsmanship and innovation.",
    paragraphs: [
      "NADFT’s Advanced Diploma in Fashion & Costume Design with AI helps aspiring designers build strong foundations in fashion and costume design while gaining practical experience in garment creation, textile applications and contemporary design practices.",
      "Through studio projects, guided assignments and AI-enabled learning, learners develop the ability to translate ideas into finished designs and build a portfolio that reflects their individual style.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Skills That Take You From Studio to Industry",
    subtitle: "The programme covers essential design disciplines and professional techniques",
    rows: [
      [
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "Design Fundamentals & Creative Studies" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Foundation in Fashion Studies" },
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Pattern Making & Garment Construction" },
        { icon: "/icons/courses/skill-illustration.svg", label: "Fashion Illustration & Draping" },
        { icon: "/icons/courses/skill-textile.svg", label: "Textile & Fabric Science" },
      ],
      [
        { icon: "/icons/courses/skill-surface.svg", label: "Luxury Surface Ornamentation" },
        { icon: "/icons/courses/skill-business.svg", label: "Fashion Business Management & Merchandising", size: [58, 45.84] },
        { icon: "/icons/courses/skill-digital.svg", label: "Digital Design & Applications" },
        { icon: "/icons/courses/skill-fashion-ai.svg", label: "Fashion AI & Smart Design Studio" },
        { icon: "/icons/courses/skill-couture.svg", label: "Luxury Couture Design Collection & Development" },
      ],
    ],
  },

  hybrid: fashionHybrid(
    "Experience flexible learning through instructor-led sessions and our AI-powered LMS.",
    "Explore AI tools to develop concepts and enhance creative workflows, while keeping human imagination and design thinking at the core.",
    [
      {
        icon: "/icons/courses/ai-curio.svg",
        title: "CURIO",
        text: "Your AI Learning Assistant: Get on-demand learning support and guidance throughout your course.",
      },
      {
        icon: "/icons/courses/ai-books.svg",
        title: "Activity Books:",
        text: "Reinforce concepts through structured exercises and practical assignments.",
      },
      {
        icon: "/icons/courses/ai-lms.svg",
        title: "AI-Powered LMS",
        text: "Access learning resources, practice materials and assignments anytime, anywhere.",
      },
    ],
  ),

  handsOn: {
    kind: "panel",
    subtitle: "Apply your learning through practical assignments and studio projects:",
    rows: [
      [
        { icon: "/icons/fashion/outcome-design.png", label: "Fashion illustration and design development" },
        { icon: "/icons/fashion/outcome-garment.png", label: "Textile exploration and surface ornamentation." },
        { icon: "/icons/fashion/outcome-luxury.png", label: "Pattern drafting and garment construction." },
        { icon: "/icons/fashion/outcome-portfolio.png", label: "Draping and couture techniques." },
      ],
      [
        { icon: "/icons/fashion/outcome-business.png", label: "Costume concepts and character-based design." },
        { icon: "/icons/fashion/outcome-career.png", label: "AI-assisted design exploration." },
        { icon: "/icons/fashion/outcome-design.png", label: "Fashion collection development." },
        { icon: "/icons/fashion/outcome-garment.png", label: "Final portfolio presentation." },
      ],
    ],
  },

  portfolio: {
    imageSide: "right",
    eyebrow: "Portfolio & Capstone Project",
    title: "Make your work speak for you.",
    titleColor: "#000000",
    paragraphs: [
      "Develop a portfolio showcasing your design concepts, illustrations, textile explorations and garment construction skills.",
      "The programme culminates in a luxury couture collection or industry-oriented fashion project, assessed through project presentation and jury evaluation.",
    ],
    image: { src: `${img}/portfolio-original.webp`, alt: "Laptop, fashion sketches and fabric swatches on a design desk", width: 4096, height: 2731, frame: { width: 606, height: 545 } },
  },

  careers: {
    title: "Where Can Your Skills Take You?",
    subtitle: "Explore career pathways across fashion, apparel, costume and creative industries:",
    rows: [
      [
        { icon: "/icons/fashion/career-designer.png", label: "Fashion Designer" },
        { icon: "/icons/fashion/career-costume.png", label: "Costume Designer" },
        { icon: "/icons/fashion/career-pattern.png", label: "Pattern Maker & Garment Technologist" },
        { icon: "/icons/fashion/career-illustrator.png", label: "Fashion Illustrator & Visual Communicator" },
        { icon: "/icons/fashion/career-production.png", label: "Apparel Production Manager" },
      ],
      [
        { icon: "/icons/fashion/career-stylist.png", label: "Fashion Stylist" },
        { icon: "/icons/fashion/career-surface.png", label: "Surface Ornamentation & Embroidery Specialist" },
        { icon: "/icons/fashion/career-buyer.png", label: "Fashion Buyer & Merchandiser" },
        { icon: "/icons/fashion/career-brand.png", label: "Brand Manager / Fashion Entrepreneur" },
        { icon: "/icons/fashion/career-textile.png", label: "Textile & Product Developer" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Aspiring fashion and costume designers.",
      "Students passionate about clothing, textiles and styling.",
      "Individuals interested in film, television and costume creation.",
      "Aspiring fashion entrepreneurs.",
      "Beginners looking for comprehensive fashion design training.",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, -0.0005, 0.9833, 0.8358] },
    items: [
      "Strong foundations in design thinking and creative fundamentals.",
      "Hands-on studio learning and practical assignments.",
      "AI-integrated learning support.",
      "Industry-oriented curriculum and projects.",
      "Portfolio and capstone development.",
      "Career-focused skill development.",
    ],
  },

  faqLead: "Common questions asked.......",
  listGap: 18,
  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Advanced Diploma runs for 1 year and includes 452 learning hours: 80% practical and 20% theory.",
    },
    {
      question: "Do I need prior fashion design experience?",
      answer:
        "No. The programme starts with design fundamentals and foundation fashion studies, so beginners looking for comprehensive fashion design training are welcome.",
    },
    {
      question: "Will I learn garment construction?",
      answer:
        "Yes. Pattern making and garment construction is a core module, along with pattern drafting, draping and couture techniques in studio projects.",
    },
    {
      question: "Is AI included in the programme?",
      answer:
        "Yes. Learning is AI-integrated: you work with CURIO, our AI learning assistant, and the AI-powered LMS, and explore AI-assisted design in the Fashion AI & Smart Design Studio.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. You build a portfolio of design concepts, illustrations, textile explorations and garment construction work, culminating in a couture collection or industry-oriented fashion project assessed through presentation and jury evaluation.",
    },
    {
      question: "What career opportunities can I explore?",
      answer:
        "Graduates can pursue roles such as fashion designer, costume designer, pattern maker, fashion illustrator, stylist, fashion buyer and merchandiser, apparel production manager or fashion entrepreneur.",
    },
  ],
};

export default fashionAdvanced;
