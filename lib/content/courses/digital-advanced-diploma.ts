import type { CoursePageContent } from "@/lib/types";
import { aiCardText, courseStats, foundationHybrid } from "./shared";

const img = "/images/courses/digital-advanced-diploma";
const icon = "/icons/courses/digital";

/** Figma: "Design COURSE 1: Advanced Diploma" (474:14463). */
const digitalAdvancedDiploma: CoursePageContent = {
  slug: "advanced-diploma-visual-design-digital-media-ai",
  theme: "digital",
  streamHref: "/digital-design",
  name: "Advanced Diploma in Visual Design & Digital Media with AI",
  metaDescription:
    "A 1-year, 520-hour advanced diploma in visual design and digital media with AI at Naturals ADFT: graphic design, digital content, UI design and VFX & motion graphics.",

  hero: {
    title: "Advanced Diploma in Visual Design & Digital Media with AI",
    tagline: "From Creative Thinking to Digital Design Excellence",
    // The Figma frame repeats the interior course's hero copy here; this line is written from the
    // programme overview until the design team supplies the final text.
    description:
      "Develop creative thinking, visual communication and digital design skills. Progress from graphic design and digital content creation to UI design and VFX & motion graphics, with hands-on projects and AI-enabled creative tools.",
    image: { src: `${img}/hero-original.webp`, alt: "Designer drawing on a tablet beside a laptop and coloured pencils", width: 2000, height: 1333 },
    imageBox: { left: 516, top: 0, width: 1010, height: 673 },
    height: 533,
    titleWidth: 712,
    descriptionWidth: 531,
    gaps: { tagline: 24, description: 16, cta: 34 },
  },

  stats: courseStats("520", "1", "Year", "AI-Enabled Creative Workflows", 214),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Designer drawing on a graphics tablet at a desk", width: 3000, height: 2000, frame: { width: 606, height: 545 }, crop: [0.045, 0, 0.7413, 1] },
    paragraphGap: 16,
    paragraphs: [
      "The world of design and digital media is constantly evolving. From powerful brand identities and engaging digital content to intuitive user interfaces and compelling motion graphics, creative professionals shape how people experience the digital world.",
      "The Naturals ADFT Advanced Diploma in Visual Design & Digital Media with AI is a comprehensive programme designed to develop creative thinking, visual communication and digital design capabilities.",
      "Progress through three specialised learning stages, beginning with graphic design and digital content creation, followed by UI design and VFX and motion graphics.\nExplore design fundamentals, branding, typography, packaging, content strategy, interface design, animation, video production and visual storytelling.",
      "Gain hands-on experience with industry-relevant creative software and emerging AI-enabled tools. Build practical design outputs and develop a portfolio that demonstrates your creative and digital capabilities.",
    ],
  },

  learn: {
    kind: "columns",
    eyebrow: "What You Will Learn",
    // Figma repeats the interior heading here; this uses the digital stream's heading from Course 2.
    title: "Explore the essential disciplines of Visual Communication and Digital Design",
    titleSize: "md",
    columns: [
      {
        title: "Graphic Design & Digital Content Creation",
        items: [
          "Fundamentals of Communication Design",
          "Colour Theory & Psychology",
          "Typography & Font Pairing",
          "Composition, Hierarchy, Balance & Alignment",
          "Design Critique & Visual Analysis",
          "Logo & Branding Design",
          "Packaging Design",
          "Social Media Creatives",
          "Book Layout & Publication Design",
          "Web Asset Creation",
          "Content Strategy & Copywriting",
          "Personal Branding & Digital Content Creation",
        ],
      },
      {
        title: "UI Design – Digital Product Design",
        items: [
          "Web Design Principles",
          "Layout & Composition for Interfaces",
          "UI Components & Visual Hierarchy",
          "User Interaction Principles",
          "Mobile-First Design",
          "Navigation Systems",
          "Design Systems & Consistency",
          "Accessibility Fundamentals",
          "User Flows & Screen Structure",
          "Wireframing & Prototyping",
          "Design Handoff Basics",
        ],
      },
      {
        title: "VFX & Motion Graphics",
        items: [
          "Post-Production Techniques",
          "Storyboarding for Motion",
          "Video Production Fundamentals",
          "Motion Graphics Principles",
          "Animation Fundamentals",
          "Motion Tracking & Masking",
          "Compositing & Scene Integration",
          "Typography & Logo Animation",
          "Promotional Video Creation",
        ],
      },
    ],
  },

  hybrid: foundationHybrid("AI-INTEGRATED HYBRID LEARNING", [
    { icon: "/icons/courses/ai/ai-for-creators-2.svg", title: "AI for Creators", subtitle: "6-Hour Foundation Module", text: aiCardText.aiForCreators },
    { icon: "/icons/courses/ai/curio-2.svg", title: "CURIO", subtitle: "Your AI Learning Assistant", text: aiCardText.curio },
    { icon: "/icons/courses/ai/practice-handbooks-2.svg", title: "Practice Handbooks", text: aiCardText.handbooks },
    { icon: "/icons/courses/ai/ai-powered-lms-2.svg", title: "AI-Powered LMS", text: aiCardText.lms },
  ]),

  handsOn: {
    kind: "columns",
    title: "Hands-on Learning & Creative Projects",
    subtitle: "Apply your learning through practical design exercises and creative assignments",
    columns: [
      {
        title: "Graphic Design & Branding",
        items: [
          "Develop a colour theory and typography",
          "Create a brand identity and branding guide",
          "Design product packaging",
          "Develop social media creatives",
          "Create publication and book layouts.\nDesign web assets",
        ],
      },
      {
        title: "UI Design",
        items: [
          "Create website structures and page hierarchies",
          "Develop wireframes and sitemaps",
          "Design responsive website layouts",
          "Create landing page designs",
          "Develop a design system",
          "Design a digital application",
        ],
      },
      {
        title: "VFX & Motion Graphics",
        items: [
          "Develop a storyboard",
          "Animate a brand logo",
          "Create title graphics",
          "Experiment with motion tracking",
          "Produce a short promotional video",
          "Create a demo reel sequence",
        ],
      },
    ],
  },

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-1-original.webp`, alt: "Video editing workstation showing a guitarist on screen", width: 4096, height: 2304, frame: { width: 606, height: 800 }, crop: [0.0945, 0.03, 0.3729, 0.8753] },
    title: "Portfolio Development",
    titleWeight: 900,
    paragraphs: [
      "Build a creative portfolio that demonstrates your ability to translate ideas into visual communication, digital experiences and motion-based content.\nYour portfolio can include:",
    ],
    list: [
      "Brand identity and branding guides",
      "Logo and packaging designs",
      "Social media campaigns and digital creatives",
      "Publication and book layouts",
      "Website and landing page designs",
      "UI wireframes and prototypes",
      "Design systems and digital application concepts",
      "Storyboards and animated logos",
      "Motion graphics and promotional videos",
      "Video editing and demo reel sequences",
    ],
    footnote:
      "The programme's practical assignments provide opportunities to develop a diverse collection of creative outputs across different design disciplines",
  },

  careers: {
    title: "Career Opportunities",
    subtitle:
      "Explore potential career pathways across graphic design, digital media, user interface design and motion graphics",
    centeredHead: true,
    centered: true,
    cardWidth: 280,
    cardHeight: 126,
    padding: 14,
    iconSize: 58,
    rows: [
      [
        { icon: `${icon}/career-graphic-designer.svg`, label: "Graphic Designer" },
        { icon: `${icon}/career-visual-communication-designer.svg`, label: "Visual Communication Designer" },
        { icon: `${icon}/career-brand-identity-designer.svg`, label: "Brand Identity Designer" },
        { icon: `${icon}/career-packaging-designer.svg`, label: "Packaging Designer" },
      ],
      [
        { icon: `${icon}/career-digital-content-designer.svg`, label: "Digital Content Designer" },
        { icon: `${icon}/career-social-media-creative-designer.svg`, label: "Social Media Creative Designer" },
        { icon: `${icon}/career-ui-designer.svg`, label: "UI Designer" },
        { icon: `${icon}/career-junior-ui-ux-designer.svg`, label: "Junior UI/UX Designer" },
      ],
      [
        { icon: `${icon}/career-web-digital-interface-designer.svg`, label: "Web & Digital Interface Designer" },
        { icon: `${icon}/career-motion-graphics-designer.svg`, label: "Motion Graphics Designer" },
        { icon: `${icon}/career-vfx-artist.svg`, label: "VFX Artist" },
        { icon: `${icon}/career-video-editor.svg`, label: "Video Editor" },
      ],
      [
        { icon: `${icon}/career-digital-media-creator.svg`, label: "Digital Media Creator" },
        { icon: `${icon}/career-creative-design-entrepreneur.svg`, label: "Creative Design Entrepreneur", size: [50, 50] },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Students passionate about art, design and creativity",
      "Aspiring graphic and visual communication designers",
      "Individuals interested in branding and digital content creation",
      "Creative learners looking to develop digital design skills",
      "Aspiring animators and motion graphics professionals",
      "Beginners looking to build skills in digital design and creative media",
      "Individuals interested in combining creativity with emerging AI technologies",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-8437a16a.webp", alt: "Designer working at a desk with a monitor", width: 4096, height: 2731, frame: { width: 458, height: 680 }, crop: [0.1311, 0.0511, 0.4481, 0.9348] },
    imageWidth: 458,
    centered: true,
    gap: 19,
    indent: 39,
    items: [
      "**Progressive Learning Pathway:** A structured one-year programme covering graphic design, digital content, UI design and motion graphics",
      "**Foundation-to-Application Approach:** Develop strong design fundamentals before progressing to specialised creative disciplines",
      "**AI-Enabled Learning:** Explore emerging AI tools and their applications in creative workflows",
      "**Software-Based Training:** Gain hands-on exposure to Adobe Creative Cloud, Figma, Blender and other creative platforms",
      "**Practical Learning:** Apply concepts through structured design activities and creative assignments",
      "**Multi-Disciplinary Exposure:** Develop capabilities across branding, digital media, interface design and visual storytelling",
      "**Portfolio Development:** Build a diverse collection of creative outputs to demonstrate your skills",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Advanced Diploma runs for one year and includes 520 learning hours.",
    },
    {
      question: "Do I need prior experience in graphic design?",
      answer:
        "No. The programme builds strong design fundamentals first, so beginners looking to build skills in digital design and creative media are welcome.",
    },
    {
      question: "Which software will I learn?",
      answer:
        "You gain hands-on exposure to Adobe Creative Cloud, Figma, Blender and other creative platforms, along with emerging AI-enabled tools.",
    },
    {
      question: "Will I learn AI-powered graphic design?",
      answer:
        "Yes. Every learner begins with AI for Creators, a 6-hour foundation module, and explores AI tools and their applications across creative workflows, supported by CURIO and the AI-powered LMS.",
    },
    {
      question: "Will I work on practical design projects?",
      answer:
        "Yes. You create brand identities, packaging, social media creatives, publication layouts, website and app designs, storyboards, logo animations and promotional videos.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. You build a creative portfolio spanning branding, digital content, UI design and motion graphics, from brand guides and wireframes to animated logos and demo reels.",
    },
    {
      question: "Can I specialise in a particular creative discipline?",
      answer:
        "The programme progresses through three stages: graphic design and digital content creation, UI design, and VFX and motion graphics. This lets you discover the discipline you want to pursue while building a multi-disciplinary portfolio.",
    },
  ],
};

export default digitalAdvancedDiploma;
