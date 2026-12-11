import type { Metadata } from "next";
import Image from "next/image";
import LeadershipCard, { type Leader } from "@/components/sections/LeadershipCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us | Naturals ADFT",
  description:
    "Naturals ADFT — Academy of Design, Fashion & Technology — is redefining the way creative minds learn through studio-based learning and technology-enabled skills.",
  alternates: { canonical: "/about" },
};

const Mark = ({ className }: { className?: string }) => (
  <Image src="/icons/mode.svg" alt="" width={113} height={48} className={`${styles.mark} ${className ?? ""}`} />
);

const programs = [
  {
    image: "/images/about/program-fashion.webp",
    color: "pink",
    tag: "Cut · Drape · Couture",
    title: "Fashion &\nCostume Design",
    desc: "Discover the world of fashion through design development, garment construction, styling, textiles, digital fashion tools and contemporary industry practices.",
  },
  {
    image: "/images/about/program-interior.webp",
    color: "yellow",
    tag: "Light · Form · Space",
    title: "Interior &\nSpatial Design",
    desc: "Learn to conceptualise and develop functional, aesthetically engaging spaces through spatial planning, materials, design principles, visualisation and digital tools.",
  },
  {
    image: "/images/about/program-digital.webp",
    color: "blue",
    tag: "Pixel · Motion · AI",
    title: "Digital Design &\nCreative Media",
    desc: "Explore visual communication, digital design, multimedia and emerging creative technologies to develop skills across today's rapidly evolving media landscape.",
  },
];

const leaders: Leader[] = [
  {
    name: "S. Karaiadiselvan",
    role: "Chief Mentor & Business Advisor",
    image: "/images/about/leader-karaiadiselvan.webp",
    bio: [
      "With over three decades of entrepreneurial and business leadership experience, S. Karaiadiselvan is a prominent advocate of franchising, skill development and entrepreneurship. He has built and scaled large multi-brand business networks across education, beauty and wellness, reaching millions of learners and empowering entrepreneurs across India and international markets.",
      "As a Director of Naturals Salon & Spa, he continues to drive business expansion, franchise development and opportunities for women entrepreneurs. A recipient of the Times Ascent Asia-Pacific HRM Congress Award (2018), Forbes India-featured entrepreneur and author of two books on entrepreneurship, he brings a wealth of practical experience, mentorship and strategic vision to Naturals ADFT.",
    ],
  },
  {
    name: "Shibu Peethambaran",
    role: "Director – Operations & Partner Growth",
    image: "/images/about/leader-shibu.webp",
    bio: [
      "With 26 years of experience in the skill development, education and training industry, Shibu Peethambaran brings extensive expertise in international business, e-learning, franchising and entrepreneurship development. Having explored business opportunities across more than 30 countries, he has worked with multinational corporations, government institutions and high-net-worth individuals.",
    ],
  },
  {
    name: "Malarvizhi Pandian",
    role: "Director - Growth Marketing & Strategy",
    image: "/images/about/leader-malarvizhi.webp",
    bio: [
      "With over 23 years of experience in brand strategy, digital marketing and business growth, Malarvizhi Pandian has helped build and expand education and skill development brands across international markets. Her work includes supporting expansion across 23 countries, launching digital learning platforms and developing integrated marketing ecosystems.",
    ],
  },
];

const QuoteGlyph = ({ className }: { className?: string }) => (
  <Image src="/images/about/quote-open.svg" alt="" width={135} height={76} className={className} aria-hidden="true" />
);

const pillars = [
  { n: "01", title: "Conceptual Understanding" },
  { n: "02", title: "Studio Practice" },
  { n: "03", title: "Real-World Assignments" },
  { n: "04", title: "Technology-Assisted Exploration" },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* 1 ── Hero ───────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroWave} aria-hidden="true">
          <Image src="/images/about/hero-wave.webp" alt="" fill sizes="100vw" preload />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.heroEyebrow}>About Us</p>
          <h1 className={styles.heroTitle}>
            Taking creative Education closer
            <br />
            to ever Aspiring Designer
          </h1>
          <span className={styles.heroRule} />
          <p className={styles.heroSub}>
            Design Education <span>|</span> Studio-Based Learning <span>|</span> Technology-Enabled Skills
          </p>
        </div>
      </section>

      {/* 2 ── Redefining ─────────────────────────────────────────────────── */}
      <section className={`container ${styles.redefine}`}>
        <div className={styles.redefineCopy}>
          <Mark />
          <p className={styles.eyebrow}>About Naturals ADFT</p>
          <h2 className={styles.h2}>
            Redefining the Way
            <br />
            Creative Minds Learn
          </h2>
          <p className={styles.body}>
            Naturals Academy of Design, Fashion &amp; Technology (NADFT) is a skill development initiative of IntelliNXT
            Learning &amp; Technologies Pvt. Ltd., supported by Naturals Salon Pvt Ltd It is dedicated to preparing the
            next generation of designers, creative professionals and entrepreneurs through industry-oriented education.
          </p>
          <p className={styles.body}>
            At Naturals ADFT, we encourage curiosity, independent thinking and a hands-on approach to mastering new
            skills. Our programmes across Fashion &amp; Costume Design, Interior &amp; Spatial Design, and Digital &amp;
            Creative Media combine strong design foundations, practical industry exposure and emerging technologies to
            equip learners with relevant skills and professional confidence.
          </p>
          <p className={styles.body}>
            Going beyond conventional classroom learning, our programmes integrate hands-on projects, industry exposure,
            AI-powered tools and contemporary learning methodologies. We focus on developing practical competencies,
            creative thinking and professional capabilities that align with evolving industry expectations.
          </p>
          <div className={styles.tags}>
            <span className={styles.tag}>An IntelliNXT Skill Development Initiative</span>
            <span className={styles.tag}>Supported by Naturals Salon</span>
          </div>
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.redefineRight}>
          <h3 className={styles.rightHeading}>
            Creative Education. Practical Skills.
            <br />
            Future Possibilities.
          </h3>
          <div className={styles.programList}>
            {programs.map((p) => (
              <article key={p.title} className={`${styles.programCard} ${styles[`prog_${p.color}`]}`}>
                <div className={styles.programThumb}>
                  <Image src={p.image} alt={p.title.replace("\n", " ")} width={165} height={150} unoptimized />
                </div>
                <div className={styles.programText}>
                  <p className={styles.programTag}>{p.tag}</p>
                  <h4 className={styles.programTitle}>{p.title}</h4>
                  <p className={styles.programDesc}>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3 ── Our Vision ─────────────────────────────────────────────────── */}
      <section className="container">
        <div className={styles.vision}>
          <QuoteGlyph className={styles.quoteTop} />
          <QuoteGlyph className={styles.quoteBottom} />
          <div className={styles.visionInner}>
            <Mark className={styles.markCenter} />
            <h2 className={styles.visionTitle}>Our Vision</h2>
            <p className={styles.visionText}>
              To make quality creative education accessible and relevant, nurturing innovative thinkers, skilled
              professionals and entrepreneurial leaders.
            </p>
          </div>
        </div>
      </section>

      {/* 4 ── Concept First. AI Next ─────────────────────────────────────── */}
      <section className={`container ${styles.concept}`}>
        <div className={styles.conceptCopy}>
          <Mark />
          <p className={styles.conceptLabel}>Our Learning Philosophy</p>
          <h2 className={styles.conceptTitle}>
            Concept First.
            <br />
            <span>AI Next</span>
          </h2>
          <div className={styles.conceptBody}>
            <p>
              We believe that strong fundamentals, independent thinking and human imagination must remain at the heart of
              design education.
            </p>
            <p>
              At ADFT, AI and emerging technologies complement core design skills, enabling students to explore
              possibilities, improve workflows and expand their creative capabilities.
            </p>
          </div>
        </div>
        <div className={styles.pillarsWrap}>
          <h3 className={styles.pillarsHead}>A well-rounded learning experience.</h3>
          <p className={styles.pillarsSub}>Four pillars. Once creative learning journey.</p>
          <ol className={styles.pillars}>
            {pillars.map((p) => (
              <li key={p.n}>
                <span>{p.n}</span>
                <strong>{p.title}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 ── Leadership Team ────────────────────────────────────────────── */}
      <section className={`container ${styles.leadership}`}>
        <div className={styles.leadershipHead}>
          <Mark className={styles.markCenter} />
          <p className={styles.eyebrow}>Leadership Team</p>
          <h2 className={styles.leadershipTitle}>Vision Backed By Experience</h2>
          <p className={styles.leadershipIntro}>
            ADFT brings together a leadership team with diverse strengths across entrepreneurship, business management,
            brand building and strategic development. Their collective experience provides the foundation for an
            institution that connects education with evolving industry needs.
          </p>
        </div>
        <div className={styles.leaderGrid}>
          {leaders.map((l) => (
            <LeadershipCard key={l.name} leader={l} />
          ))}
        </div>
      </section>
    </div>
  );
}
