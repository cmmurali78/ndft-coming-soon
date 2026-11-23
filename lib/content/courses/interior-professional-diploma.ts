import type { CoursePageContent } from "@/lib/types";
import { aiCardText, courseStats, foundationHybrid } from "./shared";

const img = "/images/courses/interior-professional-diploma";
const icon = "/icons/courses/interior";

/** Figma: "INTERIOR COURSE 2: 6-MONTH PROGRAMME" (422:6920). */
const interiorProfessionalDiploma: CoursePageContent = {
  slug: "professional-diploma-interior-design-space-planning",
  theme: "interior",
  streamHref: "/interior-spatial",
  name: "Professional Diploma in Interior Design & Space Planning",
  metaDescription:
    "A 6-month, 240-hour professional diploma in interior design and space planning at Naturals ADFT: space planning, AutoCAD, 3D modelling, materials, finishes and visualisation.",

  hero: {
    title: "Professional Diploma in Interior Design & Space Planning",
    tagline: "Imagine Spaces. Master Design. Shape Experiences.",
    description:
      "Transform your creative vision into professional interior design expertise. Master space planning, architectural drawings, AutoCAD, 3D modelling, materials, finishes and visualisation through hands-on studio learning and real-world design projects.",
    image: { src: `${img}/hero-original.webp`, alt: "Measuring tape, pencils and drafting tools on a desk", width: 2000, height: 1333 },
    imageBox: { left: 479, top: 42, width: 980, height: 653 },
    height: 533,
    titleWidth: 712,
    gaps: { tagline: 24, description: 16, cta: 34 },
  },

  stats: courseStats("240", "6", "Months", "AI-Integrated Learning"),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Bright living room with a sofa and armchairs", width: 4096, height: 2296, frame: { width: 606, height: 545 }, crop: [0.2046, 0.0522, 0.5908, 0.9478] },
    title: "From Spatial Concepts to Real-World Design",
    paragraphs: [
      "Great interiors begin with an understanding of people, spaces and functionality. The Naturals ADFT Professional Diploma in Interior Design & Space Planning introduces learners to the essential principles of interior design, spatial planning, materials and digital design tools.",
      "Through structured studio exercises and practical projects, learners gain hands-on experience in developing space layouts, preparing technical drawings, creating 3D models and presenting design concepts.",
      "Combining design fundamentals with applied digital workflows, the programme helps learners build the creative and technical skills required to contribute to interior design projects.",
    ],
  },

  learn: {
    kind: "cards",
    eyebrow: "What You Will Learn",
    title: "Build Your Foundation in Interior & Spatial Design",
    centered: true,
    cardWidth: 293,
    rows: [
      [
        { icon: `${icon}/skill-interior-design-design-thinking.svg`, label: "Interior Design & Design Thinking" },
        { icon: `${icon}/skill-spatial-planning-functional-layouts.svg`, label: "Spatial Planning & Functional Layouts", size: [65, 65] },
        { icon: `${icon}/skill-materials-finishes-lighting.svg`, label: "Materials, Finishes & Lighting" },
        { icon: `${icon}/skill-furniture-planning-ergonomics-2.svg`, label: "Furniture Planning & Ergonomics" },
      ],
      [
        { icon: `${icon}/skill-sketchup-3d-modelling.svg`, label: "SketchUp 3D Modelling" },
        { icon: `${icon}/skill-photoshop-presentation-techniques.svg`, label: "Photoshop & Presentation Techniques" },
        { icon: `${icon}/skill-d5-twinmotion-rendering.svg`, label: "D5 / Twinmotion Rendering" },
        { icon: `${icon}/skill-revit-bim-fundamentals.svg`, label: "Revit / BIM Fundamentals" },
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
    subtitle: "From Design Exercises to Real-World Applications",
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

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-1-original.webp`, alt: "Interior designer sketching a floor plan with colour swatches", width: 2923, height: 2000, frame: { width: 606, height: 545 }, crop: [0.0005, 0, 0.7608, 1] },
    eyebrow: "Portfolio Development",
    title: "Showcase What You Can Design",
    paragraphs: [
      "Develop a portfolio featuring your design concepts, spatial layouts, technical drawings, 3D models and rendered presentations",
      "The programme includes a residential design project that helps learners demonstrate their understanding of interior design fundamentals and practical workflows",
    ],
    paragraphGap: 10,
  },

  careers: {
    eyebrow: "Career Opportunities",
    title: "Begin Your Journey in Interior Design",
    subtitle: "Potential entry-level pathways include",
    cardWidth: 280,
    cardHeight: 117,
    padding: 14,
    iconSize: 58,
    rows: [
      [
        { icon: `${icon}/career-interior-designer.svg`, label: "Interior Design Assistant" },
        { icon: `${icon}/career-junior-interior-designer.svg`, label: "Junior Interior Designer" },
        { icon: `${icon}/career-cad-designer-draftsperson.svg`, label: "CAD Draftsperson" },
        { icon: `${icon}/career-3d-visualisation-artist.svg`, label: "3D Modelling Assistant", size: [60, 60] },
      ],
      [
        { icon: `${icon}/career-interior-design-visualizer.svg`, label: "Interior Design Visualization Assistant" },
        { icon: `${icon}/career-design-presentation-specialist.svg`, label: "Design Presentation Assistant" },
        { icon: `${icon}/career-spatial-design-assistant-2.svg`, label: "Spatial Design Assistant" },
        { icon: `${icon}/career-interior-design-entrepreneur-2.svg`, label: "Interior Design Entrepreneur", size: [50, 50] },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Beginners interested in interior design",
      "Students passionate about spaces and aesthetics",
      "Individuals interested in architecture and spatial planning",
      "Creative learners looking to develop digital design skills",
      "Aspiring interior design professionals and entrepreneurs",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    subtitle: "Learn. Practice. Design.",
    image: { src: "/images/courses/shared/why-759a24e3.webp", alt: "Rattan chair with a throw beside a sunlit window", width: 2803, height: 4096, frame: { width: 427, height: 608 }, crop: [0.0596, 0.0469, 0.8489, 0.9379] },
    centered: true,
    items: [
      "Foundation-to-application learning structure",
      "80% studio and practical learning",
      "Hands-on software training",
      "AI-powered hybrid learning support",
      "Activity books and guided assignments",
      "Residential design projects",
      "Portfolio development",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Professional Diploma runs for 6 months and includes 240 learning hours.",
    },
    {
      question: "Is prior interior design experience required?",
      answer:
        "No. The programme introduces the essential principles of interior design and space planning, so beginners interested in interior design are welcome.",
    },
    {
      question: "Which software will I learn?",
      answer:
        "You get hands-on training in SketchUp for 3D modelling, Photoshop for presentations, D5 / Twinmotion for rendering and Revit for BIM fundamentals, along with technical drawing workflows.",
    },
    {
      question: "Does the programme include practical projects?",
      answer:
        "Yes. Around 80% of learning is studio-based and practical, including kiosk, residential and commercial space design, AutoCAD drawings, 3D modelling and design presentations.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. You build a portfolio of design concepts, spatial layouts, technical drawings, 3D models and rendered presentations, including a residential design project.",
    },
    {
      question: "Can I progress to the one-year programme?",
      answer:
        "Talk to our admissions team about progressing to the Advanced Diploma in Interior & Spatial Design with AI, the one-year Industry Connect Programme.",
    },
  ],
};

export default interiorProfessionalDiploma;
