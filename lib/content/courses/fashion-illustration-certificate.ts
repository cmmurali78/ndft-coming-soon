import type { CoursePageContent } from "@/lib/types";
import { courseStats } from "./shared";

const img = "/images/courses/fashion-illustration-certificate";
const icon = "/icons/courses/fashion";

/** Sub-items shown inside each skills card (custom to this course page). */
export const fashionIllustrationSkills: Array<{ icon: string; title: string; items: string[] }> = [
  {
    icon: "/icons/courses/skill-illustration.svg",
    title: "Introduction to Fashion Illustration",
    items: [
      "Importance of fashion illustration in the fashion industry",
      "Basic elements of fashion illustration",
      "Introduction to fashion figures and croquis",
      "Understanding silhouettes and garment details",
      "Sketching necklines, sleeves, collars and pockets",
      "Pleats and garment rendering",
    ],
  },
  {
    icon: "/icons/courses/skill-fashion-studies.svg",
    title: "Fashion Figure Proportions & Basic Croquis",
    items: [
      "Understanding human proportions versus fashion proportions",
      "Introduction to the 10-head fashion croquis",
      "Sketching the head and facial elements",
      "Understanding hand and leg proportions",
    ],
  },
  {
    icon: "/icons/courses/skill-design-fundamentals.svg",
    title: "Movement & Fashion Poses",
    items: [
      "Creating standing poses",
      "Understanding movement in fashion illustration",
      "Walking and runway poses",
    ],
  },
  {
    icon: "/icons/courses/skill-pattern-making.svg",
    title: "Garment Rendering Basics",
    items: [
      "Introduction to flat rendering",
      "Colour application",
      "Texture and shading techniques",
      "Creating fabric effects",
    ],
  },
  {
    icon: "/icons/courses/skill-textile.svg",
    title: "Fabric Rendering Techniques",
    items: [
      "Fashion illustration rendering methods",
      "Rendering different fabric textures",
      "Cotton, silk, satin and denim",
      "Techniques for working with different mediums",
    ],
  },
  {
    icon: "/icons/courses/skill-surface.svg",
    title: "Creative Fashion Illustration",
    items: [
      "Exploring different illustration materials",
      "Paper-based creative illustration",
      "Fabric-based illustration",
      "Developing individual creative expression",
    ],
  },
  {
    icon: "/icons/courses/skill-couture.svg",
    title: "Fashion Portfolio Presentation",
    items: [
      "Organising fashion illustrations",
      "Presenting creative concepts",
      "Showcasing completed illustration work",
    ],
  },
];

/** Bulleted hands-on practice items (left list in the hands-on section). */
export const fashionIllustrationHandsOnBullets: string[] = [
  "Fashion figure sketching and croquis development",
  "Garment illustration and detailing",
  "Fashion poses and movement",
  "Colour, texture and shading",
  "Fabric rendering across different materials",
  "Creative illustration using mixed mediums",
];

/** Figma: "Certificate Course in Fashion Illustration & Creative Rendering" (527:3693). */
const fashionIllustrationCertificate: CoursePageContent = {
  slug: "certificate-fashion-illustration-creative-rendering",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Certificate Course in Fashion Illustration & Creative Rendering",
  metaDescription:
    "A 1-month, 44-hour certificate course in fashion illustration and creative rendering at Naturals ADFT: fashion figure proportions, garment illustration, fabric rendering and portfolio development.",

  hero: {
    title: "Certificate Course in Fashion Illustration & Creative Rendering",
    description:
      "Discover the art of fashion illustration with a practical, hands-on course designed to help you transform creative ideas into expressive fashion illustrations.",
    image: { src: `${img}/hero-original.webp`, alt: "Top-view of a fashion designer sketching garments at a creative workspace", width: 1832, height: 1220 },
    imageBox: { left: 599, top: -137, width: 916, height: 610 },
    height: 471,
    contentTop: 50,
    titleWidth: 679,
    descriptionWidth: 545,
    gaps: { description: 10, cta: 20 },
  },

  // Figma 527:3740 uses a notepad glyph for the "Online & Offline" stat, not the gear/AI icon.
  stats: courseStats("44", "1", "Month", "Online & Offline", 150, "/icons/courses/stat-mode.svg"),

  overview: {
    image: { src: `${img}/split-1-original.webp`, alt: "Designer sketching at a desk with drawing tools and paper", width: 653, height: 595, frame: { width: 606, height: 545 } },
    title: "Turn Your Fashion Ideas into Illustrations!",
    paragraphs: [
      "Fashion illustration is an essential creative skill that brings fashion concepts to life through drawing, colour and visual storytelling.",
      "The Certificate Course in Fashion Illustration & Creative Rendering at Naturals ADFT introduces you to the fundamentals of fashion sketching, figure proportions, garment illustration, movement and fabric rendering. Through guided demonstrations and practical exercises, you will develop the confidence to illustrate fashion ideas, explore different techniques and express your individual creative style.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Skills That Take You From Studio to Industry",
    subtitle: "The programme covers essential design disciplines and professional techniques",
    rows: [
      [
        { icon: "/icons/courses/skill-illustration.svg", label: "Introduction to Fashion Illustration" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Fashion Figure Proportions & Basic Croquis" },
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "Movement & Fashion Poses" },
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Garment Rendering Basics" },
      ],
      [
        { icon: "/icons/courses/skill-textile.svg", label: "Fabric Rendering Techniques" },
        { icon: "/icons/courses/skill-surface.svg", label: "Creative Fashion Illustration" },
        { icon: "/icons/courses/skill-couture.svg", label: "Fashion Portfolio Presentation" },
      ],
    ],
  },

  // No AI/hybrid learning section for this certificate course.

  handsOn: {
    kind: "feature",
    imageSide: "right",
    title: "What Will You Be Able To Create?",
    paragraphs: ["By the end of this programme, you will be able to:"],
    list: [
      "Sketch fashion figures using basic croquis and fashion proportions.",
      "Illustrate garments with different silhouettes and design details.",
      "Create standing, walking and runway poses.",
      "Apply colour, shading and texture to fashion illustrations.",
      "Render fabrics such as cotton, silk, satin and denim.",
      "Experiment with paper, fabric and other creative materials.",
      "Present your illustrations through a fashion portfolio.",
    ],
    // Background-removed cut-out (Figma 527:3887) so it sits over the yellow circle with the subject intact.
    // Crop matches the Figma mask window: torso + desk + mug, head cropped at the top.
    image: { src: `${img}/create-cutout.webp`, alt: "Man sketching at a wooden desk with a coffee mug", width: 1248, height: 1254, unoptimized: true, crop: [0.16, 0.47, 0.58, 0.53] },
  },

  portfolio: {
    imageSide: "left",
    image: { src: `${img}/split-2-original.webp`, alt: "Laptop with fashion illustrations and fabric swatches on a creative desk", width: 561, height: 780, frame: { width: 561, height: 780 } },
    eyebrow: "Hands-on Learning & Creative Practice",
    title: "Build Your Fashion Illustration Portfolio",
    titleWeight: 900,
    paragraphs: [
      "The programme focuses on practical learning through guided exercises and creative exploration.\nYou will practise:",
      "Bring your learning together through a collection of fashion illustrations that showcases your creative development.\nYour portfolio will include fashion sketches, garment illustrations, fabric renderings and creative experiments that reflect your individual style.",
    ],
  },

  careers: {
    title: "Career Opportunities",
    subtitle: "The skills developed through this programme can support further learning and entry-level opportunities in:",
    centeredHead: true,
    cardWidth: 300,
    cardHeight: 65,
    padding: 14,
    rows: [
      [
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Fashion Illustration" },
        { icon: `${icon}/career-fashion-design-assistant.svg`, label: "Fashion Design Assistance" },
        { icon: `${icon}/career-fashion-stylist.svg`, label: "Fashion Styling Assistance" },
      ],
      [
        { icon: `${icon}/career-apparel-design-assistant.svg`, label: "Apparel Design Support" },
        { icon: `${icon}/career-junior-fashion-designer.svg`, label: "Fashion Visualisation" },
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Freelance Fashion Illustration" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Beginners interested in fashion and illustration.",
      "Students passionate about drawing and creative expression.",
      "Aspiring fashion designers.",
      "Individuals interested in garment design and fabric exploration.",
      "Creative enthusiasts looking to develop fashion illustration skills.",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, 0, 0.9833, 0.8] },
    items: [
      "Beginner-friendly learning structure",
      "Guided demonstrations and practical exercises",
      "Hands-on fabric rendering techniques",
      "Exposure to different creative mediums",
      "Fashion portfolio presentation",
      "Flexible online and offline learning options",
    ],
  },

  listGap: 44,

  faqs: [
    {
      question: "What is the duration of the course?",
      answer: "The Certificate Course runs for 1 month and includes 44 learning hours of practical, guided learning.",
    },
    {
      question: "Do I need prior drawing or fashion design experience?",
      answer:
        "No. The programme is designed for beginners and starts with the fundamentals of fashion illustration, so no prior experience is needed.",
    },
    {
      question: "What will I learn during the programme?",
      answer:
        "You will learn fashion illustration fundamentals, fashion figure proportions and croquis, movement and fashion poses, garment rendering basics, fabric rendering techniques, creative illustration using different materials, and portfolio presentation.",
    },
    {
      question: "Will I learn to illustrate different fabrics?",
      answer:
        "Yes. The programme covers fabric rendering techniques for different materials including cotton, silk, satin and denim, using a variety of illustration mediums.",
    },
    {
      question: "Will I create a portfolio?",
      answer:
        "Yes. By the end of the programme, you will have a collection of fashion illustrations including fashion sketches, garment illustrations, fabric renderings and creative experiments that reflect your individual style.",
    },
    {
      question: "Is the programme available online?",
      answer:
        "Yes. The programme is available both online and offline, giving you the flexibility to learn in a format that suits you.",
    },
  ],
};

export default fashionIllustrationCertificate;


