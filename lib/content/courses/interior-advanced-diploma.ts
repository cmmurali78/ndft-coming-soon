import type { CoursePageContent } from "@/lib/types";
import { aiCardText, courseStats, foundationHybrid } from "./shared";

const img = "/images/courses/interior-advanced-diploma";
const icon = "/icons/courses/interior";

/** Figma: "INTERIOR COURSE 1: 1-YEAR PROGRAMME" (422:6143). */
const interiorAdvancedDiploma: CoursePageContent = {
  slug: "advanced-diploma-interior-spatial-design-ai",
  theme: "interior",
  streamHref: "/interior-spatial",
  name: "Advanced Diploma in Interior & Spatial Design with AI",
  metaDescription:
    "A 1-year, 520-hour industry-connect advanced diploma in interior and spatial design with AI at Naturals ADFT: space planning, CAD, 3D, rendering, BIM, site visits and internships.",

  hero: {
    title: "Advanced Diploma in Interior & Spatial Design with AI",
    tagline: "From Design Thinking to Becoming an Interior Design Pro",
    image: { src: `${img}/hero-original.webp`, alt: "Teal armchair, plant and dresser in a styled living room", width: 1535, height: 1024 },
    imageBox: { left: 702, top: -36, width: 744, height: 497 },
    titleWidth: 657,
    gaps: { tagline: 24, cta: 34 },
  },

  stats: courseStats("520", "1", "Year", "Industry Integration"),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Dining and living area of a modern apartment interior", width: 3000, height: 2000, frame: { width: 606, height: 545 } },
    title: "From Spatial Concepts to Real-World Design",
    paragraphs: [
      "Interior design combines creativity, spatial planning and technical expertise to transform spaces into functional and aesthetically engaging environments.",
      "The **Naturals ADFT One-Year Industry Connect Programme** takes learners from design fundamentals to professional practice through structured, hands-on learning and industry exposure.",
      "Explore interior design and architecture through spatial planning, materials and finishes, technical drawings, 3D modelling, rendering and immersive presentations.\nGain practical experience with industry software, AI-assisted design tools, live projects, site visits and internship opportunities. Develop the skills to design residential, commercial, retail, hospitality, exhibition and public spaces with professional guidance and mentorship.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Explore the essential disciplines of interior and spatial design",
    centered: true,
    rows: [
      [
        { icon: `${icon}/skill-interior-design-design-thinking.svg`, label: "Interior Design & Design Thinking" },
        { icon: `${icon}/skill-spatial-planning-functional-layouts.svg`, label: "Spatial Planning & Functional Layouts", size: [65, 65] },
        { icon: `${icon}/skill-materials-finishes-lighting.svg`, label: "Materials, Finishes & Lighting" },
        { icon: `${icon}/skill-furniture-planning-ergonomics.svg`, label: "Furniture Planning & Ergonomics" },
        { icon: `${icon}/skill-autocad-technical-drawings.svg`, label: "AutoCAD & Technical Drawings" },
      ],
      [
        { icon: `${icon}/skill-sketchup-3d-modelling.svg`, label: "SketchUp 3D Modelling" },
        { icon: `${icon}/skill-photoshop-presentation-techniques.svg`, label: "Photoshop & Presentation Techniques" },
        { icon: `${icon}/skill-d5-twinmotion-rendering.svg`, label: "D5 / Twinmotion Rendering" },
        { icon: `${icon}/skill-revit-bim-fundamentals.svg`, label: "Revit / BIM Fundamentals" },
        { icon: `${icon}/skill-ai-assisted-visualisation.svg`, label: "AI-Assisted Visualisation" },
      ],
      [
        { icon: `${icon}/skill-vr-ar-presentation-workflows.svg`, label: "VR / AR Presentation Workflows" },
        { icon: `${icon}/skill-working-drawings-execution-detailing.svg`, label: "Working Drawings & Execution Detailing" },
        { icon: `${icon}/skill-boq-cost-estimation-project-coordination.svg`, label: "BOQ, Cost Estimation & Project Coordination" },
      ],
    ],
  },

  hybrid: foundationHybrid("AI-Integrated Hybrid Learning", [
    { icon: "/icons/courses/ai/ai-for-creators.svg", title: "AI for Creators", subtitle: "6-Hour Foundation Module", text: aiCardText.aiForCreators },
    { icon: "/icons/courses/ai/ai-for-creators.svg", title: "CURIO", subtitle: "Your AI Learning Assistant", text: aiCardText.curio },
    { icon: "/icons/courses/ai/practice-handbooks.svg", title: "Practice Handbooks", text: aiCardText.handbooks },
    { icon: "/icons/courses/ai/ai-powered-lms.svg", title: "AI-Powered SkillPilot LMS", text: aiCardText.lms },
  ]),

  handsOn: {
    kind: "panel",
    subtitle: "Work on practical assignments and projects that reflect real interior design workflows",
    cardWidth: 220,
    cardHeight: 126,
    iconSize: 58,
    rows: [
      [
        { icon: `${icon}/project-kiosk-and-pavilion-design.svg`, label: "Kiosk and pavilion design" },
        { icon: `${icon}/project-residential-space-planning-and-design.svg`, label: "Residential space planning and design" },
        { icon: `${icon}/project-commercial-space-design.svg`, label: "Commercial space design" },
        { icon: `${icon}/project-autocad-drawings-and-detailing.svg`, label: "AutoCAD drawings and detailing" },
        { icon: `${icon}/project-3d-modelling-and-rendering.svg`, label: "3D modelling and rendering" },
      ],
      [
        { icon: `${icon}/project-ai-assisted-visualisation.svg`, label: "AI-assisted visualisation" },
        { icon: `${icon}/project-material-and-finish-selection.svg`, label: "Material and finish selection" },
        { icon: `${icon}/project-site-visits-and-documentation.svg`, label: "Site visits and documentation" },
        { icon: `${icon}/project-vendor-interaction-and-coordination.svg`, label: "Vendor interaction and coordination", size: [48, 58] },
        { icon: `${icon}/career-design-presentation-specialist.svg`, label: "Design presentations and walkthroughs" },
      ],
    ],
  },

  features: [
    {
      imageSide: "right",
      image: { src: `${img}/split-1-original.webp`, alt: "Designer reviewing a 3D interior model on a tablet", width: 4096, height: 2731, frame: { width: 606, height: 545 }, crop: [0.2205, -0, 0.7414, 1] },
      title: "Industry connect & professional exposure",
      titleWeight: 900,
      paragraphs: ["Go beyond classroom learning through exposure to professional design environments"],
      list: [
        "Sessions led by practising architects and industry professionals",
        "Real-world design workflows and project understanding",
        "Residential and commercial project exposure",
        "Site visits and execution documentation",
        "Material and vendor interaction",
        "Internship opportunities with partner firms",
        "Studio mentorship and project reviews",
      ],
    },
  ],

  portfolio: {
    imageSide: "left",
    image: { src: `${img}/split-2-original.webp`, alt: "Hands reviewing a floor plan with material swatches", width: 4096, height: 2731, frame: { width: 606, height: 545 } },
    title: "Portfolio & capstone project",
    titleWeight: 900,
    paragraphs: ["Build a comprehensive portfolio demonstrating your creative, technical and digital capabilities.\nYour portfolio can include:"],
    list: [
      "Residential and commercial design projects",
      "Concept boards and presentation sheets",
      "CAD and working drawings",
      "BOQ and cost estimation",
      "3D models and rendered visualisations",
      "Walkthrough videos",
      "VR-ready presentation outputs",
    ],
    footnote: "The programme culminates in advanced project development and professional portfolio presentation",
  },

  careers: {
    title: "Career Opportunities",
    subtitle: "Explore career pathways across interior design, architecture support, visualisation and spatial design",
    cardHeight: 126,
    padding: 14,
    iconSize: 58,
    rows: [
      [
        { icon: `${icon}/career-interior-designer.svg`, label: "Interior Designer" },
        { icon: `${icon}/career-junior-interior-designer.svg`, label: "Junior Interior Designer" },
        { icon: `${icon}/career-spatial-design-assistant.svg`, label: "Spatial Design Assistant" },
        { icon: `${icon}/career-cad-designer-draftsperson.svg`, label: "CAD Designer / Draftsperson" },
        { icon: `${icon}/career-3d-visualisation-artist.svg`, label: "3D Visualisation Artist", size: [60, 60] },
      ],
      [
        { icon: `${icon}/career-interior-design-visualizer.svg`, label: "Interior Design Visualizer" },
        { icon: `${icon}/career-design-presentation-specialist.svg`, label: "Design Presentation Specialist" },
        { icon: `${icon}/career-bim-design-assistant.svg`, label: "BIM Design Assistant" },
        { icon: `${icon}/career-interior-project-coordinator.svg`, label: "Interior Project Coordinator", size: [58, 54] },
        { icon: `${icon}/career-interior-design-entrepreneur.svg`, label: "Interior Design Entrepreneur" },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Aspiring interior and spatial designers",
      "Students interested in architecture and space planning",
      "Creative individuals passionate about interiors and visualisation",
      "Beginners looking for structured interior design training",
      "Individuals interested in digital design tools and 3D workflows",
      "Aspiring interior design entrepreneurs",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-759a24e3.webp", alt: "Rattan chair with a throw beside a sunlit window", width: 2803, height: 4096, frame: { width: 427, height: 608 }, crop: [0.0596, 0.0469, 0.8489, 0.9379] },
    centered: true,
    gap: 40,
    items: [
      "**Studio-led learning:** Develop skills through practical design exercises and projects",
      "**Industry-connected teaching:** Learn from practising professionals and understand real workflows",
      "**Complete digital workflow:** Gain exposure to CAD, 3D modelling, rendering and immersive presentations",
      "**AI-integrated learning:** Explore AI tools for design development and visualisation",
      "**Site and vendor exposure:** Understand materials, execution and project coordination",
      "**Internship pathway:** Gain opportunities for professional exposure through partner firms",
      "**Portfolio development:** Showcase your design capabilities through completed projects",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Advanced Diploma is a one-year Industry Connect Programme with 520 learning hours.",
    },
    {
      question: "Do I need prior experience in interior design?",
      answer:
        "No. The programme takes learners from design fundamentals to professional practice, so beginners looking for structured interior design training are welcome.",
    },
    {
      question: "Which software will I learn?",
      answer:
        "You work with AutoCAD for technical drawings, SketchUp for 3D modelling, Photoshop for presentations, D5 / Twinmotion for rendering and Revit for BIM fundamentals, along with VR / AR presentation workflows.",
    },
    {
      question: "Will I learn AI-assisted design?",
      answer:
        "Yes. Every learner begins with AI for Creators, a 6-hour foundation module, and the programme covers AI-assisted visualisation, supported by CURIO and the AI-powered SkillPilot LMS.",
    },
    {
      question: "Does the programme include industry exposure?",
      answer:
        "Yes. Sessions are led by practising architects and industry professionals, with site visits, material and vendor interaction, project reviews and internship opportunities with partner firms.",
    },
    {
      question: "Will I develop a professional portfolio?",
      answer:
        "Yes. Your portfolio can include residential and commercial projects, concept boards, CAD and working drawings, BOQs, 3D renders, walkthrough videos and VR-ready presentations, culminating in a professional portfolio presentation.",
    },
  ],
};

export default interiorAdvancedDiploma;
