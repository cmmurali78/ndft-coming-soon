import type { CoursePageContent, CourseStat } from "@/lib/types";

const img = "/images/courses/textile-embellishments-embroidery";
const icon = "/icons/courses/fashion";

export const textileEmbellishmentsSkills: Array<{ icon: string; title: string; items: string[] }> = [
  {
    icon: "/icons/courses/skill-textile.svg",
    title: "Foundations of Textile Embellishments & Materials",
    items: [
      "Introduction to surface ornamentation techniques",
      "Embroidery tools and materials",
      "Beads, sequins, mirrors, stones and crystals",
      "Types of mirrors, lace and trims",
    ],
  },
  {
    icon: "/icons/courses/skill-illustration.svg",
    title: "Foundational Stitches – Line & Structure",
    items: [
      "Running Stitch",
      "Back Stitch",
      "Chain Stitch",
      "Stem Stitch",
      "Split Stitch",
    ],
  },
  {
    icon: "/icons/courses/skill-surface.svg",
    title: "Decorative Stitches – Borders & Textures",
    items: [
      "Fly Stitch",
      "Feather Stitch",
      "Fishbone Stitch",
      "Herringbone Stitch",
      "Blanket Stitch",
      "Buttonhole Stitch",
      "Closed Feather Stitch",
    ],
  },
  {
    icon: "/icons/courses/skill-pattern-making.svg",
    title: "Filling Techniques & Surface Coverage",
    items: [
      "Satin Stitch",
      "Long and Short Stitch",
      "Brick Stitch",
      "Encroaching Stitch",
      "Cross Stitch",
    ],
  },
  {
    icon: "/icons/courses/skill-couture.svg",
    title: "Advanced & Raised Embroidery",
    items: [
      "Single and Double Couching",
      "Lacing and Whip Stitch",
      "Raised Satin Stitch",
      "Padding techniques",
    ],
  },
  {
    icon: "/icons/courses/skill-design-fundamentals.svg",
    title: "Decorative Knots & Embellishment Techniques",
    items: [
      "French, Bullion, Danish and Colonial Knots",
      "Lazy Daisy and Seed Stitch",
      "Bead, Sequin and Bugle Bead Attachment",
      "Stone Attachment",
    ],
  },
  {
    icon: "/icons/courses/skill-fashion-studies.svg",
    title: "Fabric Painting & Surface Printing",
    items: [
      "Fabric Painting",
      "Liquid Embroidery",
    ],
  },
  {
    icon: "/icons/courses/skill-business.svg",
    title: "Appliqué & Traditional Embroidery",
    items: [
      "Raw Edge Appliqué",
      "Reverse Appliqué",
      "Aari Embroidery",
    ],
  },
];

export const textileEmbellishmentsHandsOnBullets: string[] = [
  "Basic and advanced embroidery stitches",
  "Decorative borders and textured patterns",
  "Beadwork and embellishment techniques",
  "Fabric painting and liquid embroidery",
  "Appliqué and Aari embroidery",
  "Creative combinations of threads and materials",
];

const stats: CourseStat[] = [
  { icon: "/icons/courses/stat-hours.svg", size: [48, 48], label: "Learning Hours", value: "44" },
  { icon: "/icons/courses/stat-duration.svg", size: [48, 48], label: "Duration", value: "1", unit: "Month" },
  { icon: "/icons/courses/stat-mode.svg", size: [48, 48], label: "Sessions", value: "22" },
];

const textileEmbellishmentsEmbroidery: CoursePageContent = {
  slug: "certificate-textile-embellishments-creative-embroidery",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Certificate Course in Textile Embellishments & Creative Embroidery",
  metaDescription:
    "A 1-month, 44-hour certificate course in textile embellishments and creative embroidery at Naturals ADFT: embroidery stitches, beadwork, sequin embellishment, fabric painting, Appliqué and traditional embroidery techniques.",

  hero: {
    title: "Certificate Course in\nTextile Embellishments\n& Creative Embroidery",
    description: "Discover the art of creative embroidery and transform ordinary fabrics into beautiful textile creations.",
    image: { src: `${img}/hero-original.webp`, alt: "Person doing creative embroidery with decorative floral patterns on a hoop", width: 1042, height: 471, unoptimized: true },
    imageBox: { left: 450, top: 0, width: 990, height: 471 },
    height: 471,
    contentTop: 50,
    titleWidth: 760,
    descriptionWidth: 500,
    gaps: { description: 10, cta: 20 },
    imageObjectPosition: "center",
  },

  stats,

  overview: {
    image: { src: `${img}/split-1-original.webp`, alt: "Colourful fabric swatches and fashion design sketches on a table", width: 563, height: 641 },
    title: "Certificate Course in Textile Embellishments & Creative Embroidery",
    paragraphs: [
      "Textile embellishment brings fabrics to life through embroidery, decorative stitches and creative surface treatments. It adds texture, detail and individuality to garments and textile products.",
      "The Certificate Course in Textile Embellishments & Creative Embroidery at Naturals ADFT introduces you to a range of embroidery stitches, embellishment materials and fabric decoration techniques.",
      "Through guided demonstrations and practical exercises, you will learn to work with different threads, beads, sequins, mirrors, stones and other materials to create distinctive textile designs.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "WHAT YOU WILL LEARN",
    title: "Skills That Take You From Studio to Industry",
    subtitle: "The programme covers essential design disciplines and professional techniques",
    rows: [
      [
        { icon: "/icons/courses/skill-textile.svg", label: "Foundations of Textile Embellishments & Materials" },
        { icon: "/icons/courses/skill-illustration.svg", label: "Foundational Stitches – Line & Structure" },
        { icon: "/icons/courses/skill-surface.svg", label: "Decorative Stitches – Borders & Textures" },
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Filling Techniques & Surface Coverage" },
      ],
      [
        { icon: "/icons/courses/skill-couture.svg", label: "Advanced & Raised Embroidery" },
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "Decorative Knots & Embellishment Techniques" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Fabric Painting & Surface Printing" },
        { icon: "/icons/courses/skill-business.svg", label: "Appliqué & Traditional Embroidery" },
      ],
    ],
  },

  handsOn: {
    kind: "feature",
    imageSide: "right",
    title: "What Will You Be Able To Create?",
    paragraphs: ["By the end of this programme, you will be able to:"],
    list: [
      "Create decorative embroidery patterns using different stitches.",
      "Design textured borders and filled embroidery surfaces.",
      "Apply raised embroidery and decorative knot techniques.",
      "Embellish fabrics with beads, sequins, mirrors and stones.",
      "Experiment with fabric painting and liquid embroidery.",
      "Create Appliqué designs and explore Aari embroidery.",
      "Combine different techniques to develop unique textile designs.",
    ],
    image: { src: `${img}/create-cutout.webp`, alt: "Hands holding a fan of colourful fabric swatches", width: 943, height: 680, unoptimized: true, crop: [0.3, 0.0, 0.7, 1.0] },
  },

  portfolio: {
    imageSide: "left",
    image: { src: `${img}/split-2-original.webp`, alt: "Colourful fabric swatches with fashion sketches and pattern pieces on a clipboard", width: 563, height: 641, unoptimized: true, frame: { width: 563, height: 641 } },
    eyebrow: "Hands-on Learning & Creative Practice",
    title: "Develop Your Creative Skills",
    titleWeight: 900,
    paragraphs: [
      "Develop your skills through practical exercises involving:",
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
        { icon: `${icon}/career-fashion-design-assistant.svg`, label: "Textile Embellishment" },
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Embroidery and Surface Ornamentation" },
        { icon: `${icon}/career-junior-fashion-designer.svg`, label: "Fashion Design Assistance" },
      ],
      [
        { icon: `${icon}/career-garment-construction-assistant.svg`, label: "Boutique and Custom Garment Design" },
        { icon: `${icon}/career-fashion-entrepreneur.svg`, label: "Independent Embroidery and Craft Work" },
        { icon: `${icon}/career-apparel-design-assistant.svg`, label: "Apparel Design" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    note: "No prior embroidery experience is required.",
    items: [
      "Beginners interested in embroidery and textile art.",
      "Fashion and textile design students.",
      "Individuals passionate about hand embroidery and embellishments.",
      "Creative enthusiasts interested in fabric decoration.",
      "Aspiring designers and entrepreneurs exploring customised textile products.",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, 0, 0.9833, 0.8] },
    items: [
      "Beginner-friendly learning structure",
      "Guided demonstrations and practical exercises",
      "Exposure to a variety of embroidery stitches",
      "Hands-on experience with embellishment materials",
      "Exploration of traditional and contemporary techniques",
      "Flexible online and offline learning options",
    ],
  },

  listGap: 44,

  faqs: [
    { question: "What is the duration of the course?", answer: "The Certificate Course runs for 1 month and includes 44 learning hours across 22 sessions of practical, guided learning." },
    { question: "Do I need prior embroidery experience?", answer: "No. The programme is designed for beginners and starts with the fundamentals of embroidery and embellishment materials, so no prior experience is needed." },
    { question: "What embroidery techniques will I learn?", answer: "You will learn a wide range of techniques including foundational stitches, decorative stitches, filling techniques, raised embroidery, decorative knots, fabric painting and Appliqué." },
    { question: "Will I learn embellishment techniques?", answer: "Yes. The programme includes hands-on work with beads, sequins, mirrors, stones and other embellishment materials." },
    { question: "Will I learn fabric painting?", answer: "Yes. The programme covers fabric painting and liquid embroidery as part of the surface printing module." },
    { question: "Is the programme available online?", answer: "Yes. The programme is available both online and offline, giving you the flexibility to learn in a format that suits you." },
  ],
};

export default textileEmbellishmentsEmbroidery;



