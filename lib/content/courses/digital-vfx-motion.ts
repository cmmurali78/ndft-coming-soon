import type { CoursePageContent } from "@/lib/types";
import { aiCardText, courseStats, creativeHybrid } from "./shared";

const img = "/images/courses/digital-vfx-motion";
const icon = "/icons/courses/digital";

/** Figma: "Design COURSE 4: VFX" (474:16535). */
const digitalVfxMotion: CoursePageContent = {
  slug: "professional-certification-vfx-motion-graphics",
  theme: "digital",
  streamHref: "/digital-design",
  name: "Professional Certification in VFX & Motion Graphics",
  metaDescription:
    "A 3-month professional certification in VFX and motion graphics at Naturals ADFT: storyboarding, animation, motion tracking, compositing and video production.",

  hero: {
    title: "Professional Certification in VFX & Motion Graphics",
    tagline: "Bring Ideas to Life Through Motion & Visual Storytelling",
    description:
      "Explore animation, visual effects and motion graphics. Learn video production, storyboarding, animation and compositing through hands-on creative projects",
    image: { src: `${img}/hero-original.webp`, alt: "Video editing setup with a monitor, keyboard and headphones", width: 2000, height: 1333 },
    imageBox: { left: 681, top: -15, width: 843, height: 562 },
    height: 533,
    contentTop: 82,
    titleWidth: 675,
    gaps: { tagline: 18, description: 13, cta: 33 },
  },

  stats: courseStats("520", "3", "Months", "Practical Creative Production", 214),

  overview: {
    image: { src: `${img}/overview-original.webp`, alt: "Motion designer editing an animation timeline", width: 4096, height: 2731, frame: { width: 606, height: 648 } },
    paragraphGap: 16,
    paragraphs: [
      "Visual storytelling brings ideas to life through animation, motion graphics and visual effects. Creating compelling visual content requires creativity, storytelling skills and an understanding of digital production techniques.",
      "The Naturals ADFT Professional Certification in VFX & Motion Graphics is a three-month programme designed to develop foundational skills in animation, video production and motion-based visual communication.",
      "Explore storyboarding, motion graphics principles, animation fundamentals, post-production techniques, motion tracking, masking and compositing.",
      "Learn to create animated logos, title graphics, promotional videos and engaging visual sequences using industry-relevant creative software.",
      "Through practical assignments and creative projects, develop your production skills and build a portfolio showcasing your motion graphics and visual storytelling capabilities.",
    ],
  },

  learn: {
    kind: "cards",
    title: "What You Will Learn",
    titleSize: "md",
    centered: true,
    cardWidth: 293,
    rows: [
      [
        { icon: `${icon}/skill-post-production-techniques.svg`, label: "Post-Production Techniques" },
        { icon: `${icon}/skill-storyboarding-for-motion.svg`, label: "Storyboarding for Motion", size: [55, 58] },
        { icon: `${icon}/skill-video-production-fundamentals.svg`, label: "Video Production Fundamentals" },
        { icon: `${icon}/skill-motion-graphics-principles.svg`, label: "Motion Graphics Principles" },
      ],
      [
        { icon: `${icon}/skill-animation-fundamentals.svg`, label: "Animation Fundamentals" },
        { icon: `${icon}/skill-motion-tracking-masking.svg`, label: "Motion Tracking & Masking" },
        { icon: `${icon}/skill-compositing-scene-integration.svg`, label: "Compositing & Scene Integration" },
        { icon: `${icon}/skill-typography-logo-animation.svg`, label: "Typography & Logo Animation" },
      ],
      [{ icon: `${icon}/skill-promotional-video-creation.svg`, label: "Promotional Video Creation" }],
    ],
  },

  hybrid: creativeHybrid([
    { icon: "/icons/courses/ai/ai-for-creators-4.svg", title: "AI for Creators", subtitle: "6-Hour Foundation Module", text: aiCardText.aiForCreators },
    { icon: "/icons/courses/ai/curio-2.svg", title: "CURIO", subtitle: "Your AI Learning Assistant", text: aiCardText.curio },
    { icon: "/icons/courses/ai/practice-handbooks-2.svg", title: "Practice Handbooks", text: aiCardText.handbooks },
    { icon: "/icons/courses/ai/ai-powered-lms-2.svg", title: "AI-Powered LMS", text: aiCardText.lms },
    { icon: "/icons/courses/ai/ai-assisted-creative-tools-2.svg", title: "AI-Assisted Creative Tools", text: aiCardText.creativeTools },
  ]),

  handsOn: {
    kind: "feature",
    imageSide: "left",
    image: { src: `${img}/split-1-original.webp`, alt: "Editor working on a video project at a dual-monitor desk", width: 4096, height: 3085, frame: { width: 606, height: 545 } },
    title: "Hands-on Learning & Creative Projects",
    titleWeight: 900,
    paragraphs: ["Apply your learning through practical assignments and creative production activities"],
    list: [
      "Storyboard Development",
      "Logo Animation",
      "Title Graphics Creation",
      "Motion Tracking",
      "Short Promotional Video Production",
      "Demo Reel Sequence Creation",
    ],
  },

  portfolio: {
    imageSide: "right",
    image: { src: `${img}/split-2-original.webp`, alt: "Animator reviewing motion graphics on screen", width: 4096, height: 2296, frame: { width: 606, height: 656 } },
    title: "Portfolio Development",
    titleWeight: 900,
    paragraphs: [
      "Build a portfolio demonstrating your ability to create engaging motion graphics, animations and visual content.\nYour portfolio can include:",
    ],
    list: [
      "Storyboards",
      "Animated Logo Designs",
      "Motion Graphics & Title Sequences",
      "Motion Tracking Projects",
      "Short Promotional Videos",
      "Video Editing Projects",
      "Demo Reel Sequences",
    ],
    footnote:
      "Through structured assignments and practical projects, develop a collection of creative outputs that showcases your animation, video production and visual storytelling capabilities",
  },

  careers: {
    title: "Career Opportunities",
    subtitle:
      "Explore potential entry-level career pathways across animation, visual effects and digital media production",
    centeredHead: true,
    centered: true,
    cardWidth: 280,
    cardHeight: 126,
    padding: 14,
    iconSize: 58,
    rows: [
      [
        { icon: `${icon}/career-graphic-designer-2.svg`, label: "Motion Graphics Designer" },
        { icon: `${icon}/career-digital-content-designer-2.svg`, label: "Video Editor" },
        { icon: `${icon}/career-vfx-artist-2.svg`, label: "VFX Artist", size: [50, 50] },
        { icon: `${icon}/career-animation-designer.svg`, label: "Animation Designer" },
      ],
      [
        { icon: `${icon}/career-video-editor.svg`, label: "Video Content Creator" },
        { icon: `${icon}/career-motion-design-assistant.svg`, label: "Motion Design Assistant", size: [50, 50] },
      ],
    ],
  },

  audience: {
    title: "Who Should Enrol?",
    items: [
      "Beginners interested in animation and visual effects",
      "Students passionate about video production and digital media",
      "Creative individuals interested in motion graphics and storytelling",
      "Aspiring video editors and animation designers",
      "Individuals interested in creating promotional videos and digital content",
      "Graphic designers looking to expand into motion-based design",
    ],
  },

  why: {
    title: "Why Choose Naturals ADFT?",
    image: { src: "/images/courses/shared/why-8437a16a.webp", alt: "Designer working at a desk with a monitor", width: 4096, height: 2731, frame: { width: 458, height: 680 }, crop: [0.1311, 0.0511, 0.4481, 0.9348] },
    imageWidth: 458,
    centered: true,
    gap: 40,
    indent: 18,
    items: [
      "**Practical Creative Learning:** Develop skills through structured assignments and hands-on production activities",
      "**Industry-Relevant Software:** Gain exposure to Adobe After Effects, Adobe Premiere Pro and Blender",
      "**Animation & Motion Skills:** Explore animation fundamentals, motion graphics and visual effects techniques",
      "**Visual Storytelling:** Learn to communicate ideas through storyboards, animations and promotional videos",
      "**Creative Project Development:** Apply concepts through logo animations, title graphics and video projects",
      "**Portfolio Development:** Showcase your capabilities through completed motion graphics and video production projects",
    ],
  },

  faqs: [
    {
      question: "What is the duration of the programme?",
      answer: "The Professional Certification in VFX & Motion Graphics is a three-month programme.",
    },
    {
      question: "Do I need prior experience in animation or video editing?",
      answer:
        "No. The programme is designed for beginners and develops foundational skills in animation, video production and motion-based visual communication.",
    },
    {
      question: "Which software will I learn?",
      answer: "You gain exposure to Adobe After Effects, Adobe Premiere Pro and Blender.",
    },
    {
      question: "What will I learn in motion graphics?",
      answer:
        "You learn storyboarding, motion graphics principles, animation fundamentals, post-production, motion tracking, masking and compositing, and apply them to animated logos, title graphics and promotional videos.",
    },
    {
      question: "Will I work on practical projects?",
      answer:
        "Yes. You develop storyboards, logo animations, title graphics, motion tracking exercises, a short promotional video and a demo reel sequence.",
    },
    {
      question: "Will I develop a portfolio?",
      answer:
        "Yes. Your portfolio can include storyboards, animated logos, motion graphics and title sequences, motion tracking projects, promotional videos, editing projects and demo reels.",
    },
  ],
};

export default digitalVfxMotion;
