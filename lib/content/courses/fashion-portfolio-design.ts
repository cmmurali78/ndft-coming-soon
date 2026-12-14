import type { CoursePageContent, CourseStat } from "@/lib/types";

const img = "/images/courses/fashion-portfolio-design";
const icon = "/icons/courses/fashion";

export const fashionPortfolioSkills: Array<{ icon: string; title: string; items: string[] }> = [
  {
    icon: "/icons/courses/skill-design-fundamentals.svg",
    title: "Theme Board Development",
    items: ["Select a collection theme and create a visual direction board."],
  },
  {
    icon: "/icons/courses/skill-illustration.svg",
    title: "Inspiration Board",
    items: ["Research inspirations, visual references and design elements."],
  },
  {
    icon: "/icons/courses/skill-fashion-studies.svg",
    title: "Collection Story & Concept",
    items: ["Develop the collection story and define its creative direction."],
  },
  {
    icon: "/icons/courses/skill-textile.svg",
    title: "Colour Palette",
    items: ["Explore colour combinations and create a cohesive palette."],
  },
  {
    icon: "/icons/courses/skill-pattern-making.svg",
    title: "Designer Profile",
    items: ["Define your design identity, aesthetic and creative direction."],
  },
  {
    icon: "/icons/courses/skill-couture.svg",
    title: "Client Profile",
    items: ["Identify and develop a detailed target customer profile."],
  },
  {
    icon: "/icons/courses/skill-surface.svg",
    title: "Collection Layout",
    items: ["Plan and present the full collection range with flat sketches."],
  },
  {
    icon: "/icons/courses/skill-business.svg",
    title: "Fabric Swatches Board",
    items: ["Curate fabric swatches that align with the collection theme and mood."],
  },
  {
    icon: "/icons/courses/skill-design-fundamentals.svg",
    title: "Trims & Details Board",
    items: ["Source and present trims, embellishments and finishing details."],
  },
  {
    icon: "/icons/courses/skill-illustration.svg",
    title: "Fashion Collection Development",
    items: ["Create 25 fashion illustrations with corresponding flat sketches."],
  },
  {
    icon: "/icons/courses/skill-fashion-studies.svg",
    title: "Pattern Development",
    items: ["Develop patterns for 3 or 5 selected garments."],
  },
  {
    icon: "/icons/courses/skill-textile.svg",
    title: "Muslin Garment Development",
    items: ["Construct 3 or 5 selected garments in muslin, exploring fit and details."],
  },
  {
    icon: "/icons/courses/skill-pattern-making.svg",
    title: "Costing & Specification Sheet",
    items: ["Prepare a cost sheet and specification sheet for selected garments."],
  },
  {
    icon: "/icons/courses/skill-couture.svg",
    title: "Fashion Photoshoot",
    items: ["Present 3 or 5 completed garments through a styled photoshoot."],
  },
  {
    icon: "/icons/courses/skill-surface.svg",
    title: "Final Portfolio Presentation",
    items: ["Compile and showcase the complete collection from initial concept to finished garments."],
  },
];

const stats: CourseStat[] = [
  { icon: "/icons/courses/stat-hours.svg", size: [48, 48], label: "Learning Hours", value: "44" },
  { icon: "/icons/courses/stat-duration.svg", size: [48, 48], label: "Duration", value: "1", unit: "Month" },
  { icon: "/icons/courses/stat-mode.svg", size: [48, 48], label: "Sessions", value: "22" },
];

const fashionPortfolioDesign: CoursePageContent = {
  slug: "certificate-fashion-portfolio-design",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Certificate Course on Fashion Portfolio Design",
  metaDescription:
    "A 1-month, 44-hour certificate course on fashion portfolio design at Naturals ADFT: collection theme boards, fashion illustrations, pattern development, muslin garment construction and final portfolio presentation.",

  hero: {
    title: "Certificate Course on\nFashion Portfolio Design",
    description: "Learn how to conceptualise, design and develop your own fashion collection through a structured, hands-on programme. From building inspiration and theme boards to creating garment illustrations, developing patterns, constructing garments and presenting your final collection, take your ideas from concept to creation.",
    image: { src: `${img}/hero-original.webp`, alt: "Person holding colour books and design samples for a fashion portfolio", width: 1004, height: 471, unoptimized: true },
    imageBox: { left: 700, top: 0, width: 740, height: 471 },
    height: 471,
    contentTop: 50,
    titleWidth: 780,
    descriptionWidth: 545,
    gaps: { description: 10, cta: 20 },
    imageObjectPosition: "right center",
  },

  stats,

  overview: {
    image: { src: `${img}/split-1-original.webp`, alt: "Person at a fashion illustration easel with design sketches", width: 560, height: 680 },
    title: "Certificate Course on Fashion Portfolio Design",
    paragraphs: [
      "A fashion portfolio is more than a collection of designs. It is a creative presentation of your ideas, design thinking and ability to develop a cohesive fashion collection.",
      "The certificate course on Fashion Portfolio Design at Naturals ADFT guides you through the complete collection development process, from initial research and concept creation to garment development and final presentation. Through practical assignments and guided learning, you will transform your creative vision into a complete fashion collection.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "WHAT YOU WILL LEARN",
    title: "Skills That Take You From Studio to Industry",
    subtitle: "The programme covers essential design disciplines and professional techniques",
    rows: [
      [
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "Theme Board Development" },
        { icon: "/icons/courses/skill-illustration.svg", label: "Inspiration Board" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Collection Story & Concept" },
        { icon: "/icons/courses/skill-textile.svg", label: "Colour Palette" },
      ],
      [
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Designer Profile" },
        { icon: "/icons/courses/skill-couture.svg", label: "Client Profile" },
        { icon: "/icons/courses/skill-surface.svg", label: "Collection Layout" },
        { icon: "/icons/courses/skill-business.svg", label: "Fabric Swatches Board" },
      ],
      [
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "Trims & Details Board" },
        { icon: "/icons/courses/skill-illustration.svg", label: "Fashion Collection Development" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Pattern Development" },
        { icon: "/icons/courses/skill-textile.svg", label: "Muslin Garment Development" },
      ],
      [
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Costing & Specification Sheet" },
        { icon: "/icons/courses/skill-couture.svg", label: "Fashion Photoshoot" },
        { icon: "/icons/courses/skill-surface.svg", label: "Final Portfolio Presentation" },
      ],
    ],
  },

  handsOn: {
    kind: "feature",
    imageSide: "right",
    title: "What Will You Be Able To Create?",
    paragraphs: ["By the end of this programme, you will be able to:"],
    list: [
      "Develop a complete fashion collection around a defined theme.",
      "Create inspiration, concept and colour boards.",
      "Build a designer profile and define a target client.",
      "Develop 25 fashion illustrations with flat sketches.",
      "Explore fabrics, trims and garment finishing details.",
      "Develop patterns for 3 or 5 selected garments.",
      "Construct 3 or 5 garments in muslin.",
      "Prepare a cost sheet or specification sheet.",
      "Present 3 or 5 completed garments through a photoshoot.",
      "Compile and present a comprehensive fashion portfolio.",
    ],
    image: { src: `${img}/create-cutout.webp`, alt: "Person presenting fashion illustrations at an easel", width: 560, height: 680, unoptimized: true, crop: [0.0, 0.0, 1.0, 1.0] },
  },

  // No hands-on/portfolio section for this course (portfolio: undefined).

  careers: {
    title: "Career Opportunities",
    subtitle: "The skills developed through this programme can support further learning and entry-level opportunities in:",
    centeredHead: true,
    cardWidth: 300,
    cardHeight: 65,
    padding: 14,
    rows: [
      [
        { icon: `${icon}/career-fashion-illustrator.svg`, label: "Fashion Design" },
        { icon: `${icon}/career-junior-fashion-designer.svg`, label: "Fashion Collection Development" },
        { icon: `${icon}/career-fashion-design-assistant.svg`, label: "Assistant Fashion Designer Roles" },
        { icon: `${icon}/career-fashion-entrepreneur.svg`, label: "Independent Fashion Labels" },
      ],
      [
        { icon: `${icon}/career-apparel-design-assistant.svg`, label: "Apparel Design" },
        { icon: `${icon}/career-pattern-making-assistant.svg`, label: "Fashion Product Development" },
        { icon: `${icon}/career-fashion-entrepreneur-2.svg`, label: "Fashion Entrepreneurship" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Individuals exploring opportunities in fashion entrepreneurship.",
      "Aspiring fashion designers.",
      "Fashion design students looking to develop a portfolio.",
      "Individuals interested in creating their own fashion collection.",
      "Creative enthusiasts passionate about garment design.",
      "Beginners interested in understanding\u00A0the\nfashion collection development process.",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, 0, 0.9833, 0.8] },
    items: [
      "Structured, hands-on fashion collection development",
      "Practical exposure to the complete design process",
      "Guided concept and portfolio development",
      "Experience in illustration, pattern details and garment development",
      "Exposure to fabric, trims and garment finishing",
      "Final garment presentation and photoshoot",
      "Flexible online and offline learning options",
    ],
  },

  listGap: 10,

  faqs: [
    { question: "What is the duration of the course?", answer: "The Certificate Course runs for 1 month and includes 44 learning hours across 22 sessions of practical, guided learning." },
    { question: "What will I create during this programme?", answer: "You will create a complete fashion portfolio including theme and inspiration boards, 25 fashion illustrations, pattern development for 3–5 garments, muslin garment construction, and a final photoshoot presentation." },
    { question: "Will I learn garment construction?", answer: "Yes. The programme includes muslin garment development where you will construct 3 or 5 selected garments and explore fit and finishing details." },
    { question: "Will I learn how to develop a fashion collection concept?", answer: "Yes. The programme guides you through the complete collection development process, from initial theme research and concept creation to colour palette, fabric selection and garment development." },
    { question: "Will I prepare a fashion portfolio?", answer: "Yes. By the end of the programme, you will have compiled a comprehensive fashion portfolio showcasing your complete collection from initial concept to finished garments." },
    { question: "Is the programme available online?", answer: "Yes. The programme is available both online and offline, giving you the flexibility to learn in a format that suits you." },
  ],
};

export default fashionPortfolioDesign;




















