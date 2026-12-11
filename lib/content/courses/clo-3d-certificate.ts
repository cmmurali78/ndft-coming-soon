import type { CoursePageContent } from "@/lib/types";
import { courseStats } from "./shared";

const img = "/images/courses/clo-3d-certificate";
const fiImg = "/images/courses/fashion-illustration-certificate";

/** Sub-items shown inside each skills card (custom to this course page). */
export const clo3dSkills: Array<{ icon: string; title: string; items: string[] }> = [
  {
    icon: "/icons/courses/skill-illustration.svg",
    title: "Introduction to CLO 3D",
    items: [
      "Overview of CLO 3D interface and tools",
      "Understanding the digital garment development workflow",
      "Setting up projects and workspaces",
    ],
  },
  {
    icon: "/icons/courses/skill-fashion-studies.svg",
    title: "Avatar Creation & Measurements",
    items: [
      "Creating and customising virtual avatars",
      "Taking and applying body measurements",
      "Understanding avatar proportions",
    ],
  },
  {
    icon: "/icons/courses/skill-pattern-making.svg",
    title: "Digital 2D Pattern Making",
    items: [
      "Creating and editing 2D patterns",
      "Seam allowances and pattern adjustments",
      "Grading and sizing patterns digitally",
    ],
  },
  {
    icon: "/icons/courses/skill-design-fundamentals.svg",
    title: "3D Garment Construction & Stitching",
    items: [
      "Converting 2D patterns to 3D garments",
      "Stitching and sewing tools",
      "Simulating garment fit and drape",
    ],
  },
  {
    icon: "/icons/courses/skill-textile.svg",
    title: "Fabric Properties & Texture Development",
    items: [
      "Applying fabric properties and physics",
      "Adding colours, prints and textures",
      "Realistic fabric simulation techniques",
    ],
  },
  {
    icon: "/icons/courses/skill-surface.svg",
    title: "Virtual Garment Fitting & Corrections",
    items: [
      "Fitting garments on virtual avatars",
      "Identifying and correcting fit issues",
      "Pattern corrections based on simulation",
    ],
  },
  {
    icon: "/icons/courses/skill-couture.svg",
    title: "3D Rendering & Fashion Presentation",
    items: [
      "Producing high-quality renders",
      "Creating digital presentation boards",
      "Garment animation and virtual fashion presentations",
    ],
  },
];

/** Bulleted hands-on practice items. */
export const clo3dHandsOnBullets: string[] = [
  "Basic Garment Blocks: Create, stitch and fit 2D patterns.",
  "Pleated Skirt: Explore pleats and fabric simulation.",
  "Designer Gown: Practise garment construction and detailing.",
  "Mini Fashion Collection: Create three coordinated 3D outfits.",
];

const clo3dCertificate: CoursePageContent = {
  slug: "professional-certificate-clo-3d",
  theme: "fashion",
  streamHref: "/fashion-design",
  name: "Professional Certificate in CLO 3D",
  metaDescription:
    "A 3-month, 122-hour professional certificate in CLO 3D at Naturals ADFT: digital patternmaking, 3D garment construction, fabric simulation, virtual fitting and digital fashion portfolio development.",

  hero: {
    title: "Professional\nCertificate in CLO 3D",
    description:
      "Transform Your Fashion Designs into Realistic 3D Creations!",
    image: { src: `${img}/hero-original.webp`, alt: "Fashion model in a teal 3D dress with CLO 3D software on screen and a sketchbook", width: 1600, height: 901 },
    imageBox: { left: 0, top: -30, width: 1440, height: 619 },
    height: 471,
    heroBg: "#e99bce",
    imageObjectPosition: "center top",
    contentTop: 110,
    titleWidth: 760,
    descriptionWidth: 545,
    gaps: { description: 10, cta: 20 },
  },

  stats: courseStats("122", "3", "Months", "Online & Offline", 150, "/icons/courses/stat-mode.svg"),

  overview: {
    image: { src: `${fiImg}/split-1-original.webp`, alt: "Designer sketching at a desk with drawing tools and paper", width: 653, height: 595, frame: { width: 606, height: 545 } },
    title: "Professional Certificate in CLO 3D",
    paragraphs: [
      "CLO 3D is a digital fashion design and garment simulation software that enables designers to create, visualise and refine garments in a virtual environment.",
      "Professional Certificate in CLO 3D at Naturals ADFT introduces you to digital garment development, combining patternmaking and garment construction knowledge with 3D visualisation. You will learn to create and edit 2D patterns, stitch and simulate virtual garments, experiment with fabric properties, assess garment fit and develop coordinated digital fashion collections.",
      "The programme follows a hands-on learning approach, with practical activities and projects that build your confidence in digital fashion workflows while helping you develop a strong portfolio.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Transform Your Fashion Designs into Realistic 3D Creations!",
    subtitle: "The programme covers essential skills for creating realistic 3D garments using CLO 3D.",
    rows: [
      [
        { icon: "/icons/courses/skill-illustration.svg", label: "Introduction to CLO 3D" },
        { icon: "/icons/courses/skill-fashion-studies.svg", label: "Avatar Creation & Measurements" },
        { icon: "/icons/courses/skill-pattern-making.svg", label: "Digital 2D Pattern Making" },
        { icon: "/icons/courses/skill-design-fundamentals.svg", label: "3D Garment Construction & Stitching" },
      ],
      [
        { icon: "/icons/courses/skill-textile.svg", label: "Fabric Properties & Texture Development" },
        { icon: "/icons/courses/skill-surface.svg", label: "Virtual Garment Fitting & Corrections" },
        { icon: "/icons/courses/skill-couture.svg", label: "3D Rendering & Fashion Presentation" },
      ],
    ],
  },

  handsOn: {
    kind: "feature",
    imageSide: "right",
    title: "What Will You Be Able to Create?",
    paragraphs: ["By the end of this programme, you will be able to:"],
    list: [
      "Create and edit digital 2D garment patterns.",
      "Convert patterns into stitched and simulated 3D garments.",
      "Apply realistic fabric properties, colours, prints and textures.",
      "Fit garments on virtual avatars and make pattern corrections.",
      "Develop detailed garments with different design elements.",
      "Create coordinated digital fashion collections.",
      "Produce realistic garment renders and presentation boards.",
      "Create basic garment animations and virtual fashion presentations.",
      "Compile a digital fashion portfolio showcasing your work.",
    ],
    image: { src: `${fiImg}/create-cutout.webp`, alt: "Man sketching at a wooden desk with a coffee mug", width: 1248, height: 1254, unoptimized: true, crop: [0.16, 0.47, 0.58, 0.53] },
  },

  portfolio: {
    imageSide: "left",
    image: { src: `${fiImg}/split-2-original.webp`, alt: "Laptop with fashion illustrations and fabric swatches on a creative desk", width: 561, height: 780, frame: { width: 561, height: 780 } },
    eyebrow: "Hands-on Learning & Practical Assignments",
    title: "Build Your Digital Fashion Portfolio",
    titleWeight: 900,
    paragraphs: [
      "The programme combines software demonstrations with guided exercises and independent practice.\nYou will practise:",
      "Bring your learning together through a final project that showcases your digital fashion design capabilities.\nYour portfolio will include a customised virtual avatar, a complete 2D garment pattern, a stitched and simulated 3D garment, fabric and texture applications, virtual fitting and correction examples, front, back and side renders, a digital fashion presentation board, and a short garment animation or virtual presentation.",
    ],
  },

  careers: {
    title: "Career Opportunities",
    subtitle: "The digital fashion design skills developed through this programme can support further learning and opportunities in:",
    centeredHead: true,
    cardWidth: 300,
    cardHeight: 65,
    padding: 14,
    rows: [
      [
        { icon: "/icons/courses/fashion/career-fashion-illustrator.svg", label: "3D Fashion Design" },
        { icon: "/icons/courses/fashion/career-fashion-design-assistant.svg", label: "Digital Garment Development" },
        { icon: "/icons/courses/fashion/career-fashion-stylist.svg", label: "Virtual Fashion Visualisation" },
      ],
      [
        { icon: "/icons/courses/fashion/career-apparel-design-assistant.svg", label: "Digital Apparel Design" },
        { icon: "/icons/courses/fashion/career-junior-fashion-designer.svg", label: "Fashion Product Development Support" },
        { icon: "/icons/courses/fashion/career-fashion-illustrator.svg", label: "Digital Fashion Sampling" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Fashion design students looking to develop digital design skills.",
      "Aspiring fashion designers interested in 3D garment creation.",
      "Fashion professionals looking to explore virtual garment development.",
      "Patternmakers and garment construction enthusiasts.",
      "Individuals interested in digital fashion visualisation and presentation.",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-e56c1898.webp", alt: "Model on a runway in a sequinned pink gown", width: 948, height: 1659, frame: { width: 427, height: 608 }, crop: [0.0023, 0, 0.9833, 0.8] },
    items: [
      "Hands-on, studio-driven learning.",
      "Guided software demonstrations and practical exercises.",
      "Industry-oriented digital fashion projects.",
      "Learning through complete garment development workflows.",
      "Portfolio-focused practical assignments.",
      "Creative education backed by Naturals Salon.",
    ],
  },

  listGap: 44,

  faqs: [
    {
      question: "What is the duration of the Professional Certificate in CLO 3D?",
      answer: "The programme is three months long, comprising 122 learning hours across 61 sessions.",
    },
    {
      question: "What is CLO 3D used for?",
      answer: "CLO 3D is used for digital garment development, 3D garment simulation, virtual fitting, fabric visualisation and digital fashion presentation.",
    },
    {
      question: "Do I need prior fashion design experience?",
      answer: "Basic knowledge of fashion design is recommended. Familiarity with patternmaking, body measurements and garment construction will be helpful. Beginners may enrol but may need additional practice in patternmaking fundamentals.",
    },
    {
      question: "Will I create complete 3D garments?",
      answer: "Yes. You will develop 2D patterns, convert them into stitched 3D garments, simulate fabrics and refine garment fit through practical assignments.",
    },
    {
      question: "Will I work on a fashion collection?",
      answer: "Yes. The programme includes a mini collection project involving the development of three coordinated digital outfits.",
    },
    {
      question: "Will I learn garment animation?",
      answer: "Yes. You will be introduced to garment animation and create a short animated garment presentation or virtual runway sequence.",
    },
    {
      question: "Will I develop a portfolio?",
      answer: "Yes. Your final project will include digital patterns, 3D garments, fitting corrections, rendered views, a presentation board and a basic animation.",
    },
  ],
};

export default clo3dCertificate;
