import Image from "next/image";
import type { CSSProperties } from "react";
import CampaignChrome from "@/components/ui/CampaignChrome";
import EnrolForm, { type FixedCentre } from "@/components/sections/EnrolForm";
import {
  fashionIllustrationHandsOnBullets,
  fashionIllustrationSkills,
} from "@/lib/content/courses/fashion-illustration-certificate";
import { clo3dHandsOnBullets, clo3dSkills } from "@/lib/content/courses/clo-3d-certificate";
import { fashionPortfolioSkills } from "@/lib/content/courses/fashion-portfolio-design";
import { textileEmbellishmentsHandsOnBullets, textileEmbellishmentsSkills } from "@/lib/content/courses/textile-embellishments-embroidery";
import type { CoursePageContent, CourseStat, ImageAsset, RichText } from "@/lib/types";
import base from "./CoursePage.module.css";
import styles from "./FashionIllustrationCoursePage.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const dotColors = ["var(--yellow)", "var(--pink)", "var(--blue)"];
const px = (v: number | undefined) => (v === undefined ? undefined : `${v}px`);

function vars(entries: Record<string, string | undefined>): Vars {
  const style: Vars = {};
  for (const [k, v] of Object.entries(entries)) if (v !== undefined) style[`--${k}`] = v;
  return style;
}

function Rich({ text }: { text: RichText }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;
}

function Mark() {
  return <Image src="/icons/mode.svg" alt="" width={113} height={48} className={base.mark} />;
}

function DotList({ items, className }: { items: RichText[]; className?: string }) {
  return (
    <ul className={`${base.dotList} ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={item} style={{ "--dot": dotColors[i % dotColors.length] } as Vars}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

function Stat({ stat }: { stat: CourseStat }) {
  return (
    <div className={base.stat}>
      <Image src={stat.icon} alt="" width={stat.size[0]} height={stat.size[1]} />
      {stat.text ? (
        <p className={base.statText} style={vars({ "stat-text-w": px(stat.textWidth) })}>
          {stat.value}
        </p>
      ) : (
        <p className={base.statValueWrap}>
          {stat.label && <span className={base.statLabel}>{stat.label}</span>}
          <span className={base.statValue}>
            {stat.value}
            {stat.unit && <span className={base.statUnit}> {stat.unit}</span>}
          </span>
        </p>
      )}
    </div>
  );
}

function Photo({ image, className }: { image: ImageAsset; className?: string }) {
  const { frame, crop } = image;
  const imgStyle: CSSProperties = crop
    ? {
        position: "absolute",
        maxWidth: "none",
        width: `${100 / crop[2]}%`,
        height: `${100 / crop[3]}%`,
        left: `${(-crop[0] / crop[2]) * 100}%`,
        top: `${(-crop[1] / crop[3]) * 100}%`,
      }
    : {};
  return (
    <div
      className={`${base.photo} ${className ?? ""}`}
      style={frame ? { aspectRatio: `${frame.width} / ${frame.height}` } : undefined}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={base.photoImg}
        style={imgStyle}
        unoptimized={image.unoptimized}
      />
    </div>
  );
}

const careerBubbles: [left: string, top: number, size: number][] = [
  ["calc(100% - 180px)", 40, 180],
  ["calc(100% - 80px)", 240, 120],
  ["-60px", 60, 160],
  ["-40px", 280, 90],
  ["60%", 20, 60],
  ["40%", 320, 50],
];

export default function FashionIllustrationCoursePage({
  content,
  centre,
}: {
  content: CoursePageContent;
  centre?: FixedCentre;
}) {
  const { hero, stats, overview, learn, handsOn, portfolio, careers, audience, why, faqs } = content;

  const isClo3d = content.slug === "professional-certificate-clo-3d";
  const isTextile = content.slug === "certificate-textile-embellishments-creative-embroidery";
  const isPortfolio = content.slug === "certificate-fashion-portfolio-design";
  const skills = isClo3d ? clo3dSkills : isTextile ? textileEmbellishmentsSkills : isPortfolio ? fashionPortfolioSkills : fashionIllustrationSkills;
  const handsOnBullets = isClo3d ? clo3dHandsOnBullets : isTextile ? textileEmbellishmentsHandsOnBullets : fashionIllustrationHandsOnBullets;
  const box = hero.imageBox;
  const heroHeight = hero.height ?? 437;

  const pageVars = vars({
    "hero-h": px(heroHeight),
    // Figma: hero frame bottom at y=557, stats top at y=523 â†’ stats overlaps hero by 34px.
    "stats-overlap": px(34),
    "list-gap": px(content.listGap),
    "why-list-gap": isPortfolio ? "0px" : undefined,
    "list-text-w": isPortfolio ? "460px" : undefined,
    "gap-overview": isTextile ? "30px" : undefined,
    "why-text-w": isTextile ? "600px" : undefined,
    "why-w": isTextile ? "360px" : undefined,
  });

  const handsOnAsFeature = handsOn.kind === "feature" ? handsOn : null;

  return (
    <div className={`theme-${content.theme} ${base.page}`} style={pageVars}>
      {centre && <CampaignChrome />}

      {/* â”€â”€ Hero â”€â”€ */}
      <section
        className={base.hero}
        style={hero.heroBg ? { background: hero.heroBg } as React.CSSProperties : undefined}
      >
        <div
          className={`${base.heroImage} ${styles.heroImageBehind} ${box.left + box.width >= 1440 ? base.heroImagePinned : ""}`}
          style={vars({
            "image-left": px(box.left),
            "image-top": px(box.top),
            "image-w": px(box.width),
            "image-h": px(box.height),
          })}
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: hero.imageObjectPosition ?? "center" }}
            unoptimized
            priority
          />
        </div>
        <div
          className={`container ${base.heroInner} ${styles.heroStack}`}
          style={vars({
            "content-top": px(hero.contentTop),
            "title-w": px(hero.titleWidth),
            "desc-w": px(hero.descriptionWidth),
            "gap-desc": px(hero.gaps?.description),
            "gap-cta": px(hero.gaps?.cta),
          })}
        >
          <h1 className={base.heroTitle}>{hero.title}</h1>
          {hero.description && <p className={base.heroText}>{hero.description}</p>}
          <div className={styles.heroMeta}>
            <span><strong>New Batch Starts:</strong> {isClo3d ? "4th January 2027" : "21st December 2026"}</span>
            <span><strong>Special Offer:</strong> Up to 20% off</span>
          </div>

          <a href="#enrol" className={`btn btn--white ${base.heroCta}`}>
            Enquire Now
          </a>
        </div>
      </section>

      {/* â”€â”€ Stats bar â”€â”€ */}
      <div className={`container ${base.statsWrap}`}>
        <div className={base.stats}>
          {stats.map((stat) => (
            <Stat key={stat.value} stat={stat} />
          ))}
        </div>
      </div>

      {/* â”€â”€ Programme Overview + EnrolForm â”€â”€ */}
      <section className={`container ${styles.overviewGrid}`}>
        <div className={styles.overviewText}>
          <Mark />
          <p className={styles.overviewEyebrow}>PROGRAMME OVERVIEW</p>
          {overview.title && <h2 className={styles.overviewTitle}>{overview.title}</h2>}
          <div className={styles.overviewCopy}>
            {overview.paragraphs.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
          </div>
        </div>
        <EnrolForm stream={content.name} showLead={false} fixedCentre={centre} />
      </section>

      {/* â”€â”€ What You Will Learn (cards with sub-items) â”€â”€ */}
      <section className={`container ${base.skills}`}>
        <div className={base.centerHead}>
          <Mark />
          {learn.kind === "cards" && learn.eyebrow && (
            <p className={styles.skillsEyebrow}>{learn.eyebrow}</p>
          )}
          <h2 className={base.display}>{learn.title}</h2>
          {learn.kind === "cards" && learn.subtitle && (
            <p className={base.skillsSubtitle}>{learn.subtitle}</p>
          )}
        </div>
        <div className={styles.skillsGrid}>
          {Array.from({ length: Math.ceil(skills.length / 4) }, (_, i) => skills.slice(i * 4, i * 4 + 4)).map((row, ri) => (
            <div key={ri} className={styles.skillsRow}>
              {row.map((skill, si) => {
                const cardIndex = ri * 4 + si + 1;
                return (
                <div key={skill.title} className={styles.skillBigCard}>
                  {isTextile
                    ? <span className={styles.skillBadge}>{cardIndex}</span>
                    : !isPortfolio && <Image src={skill.icon} alt="" width={42} height={42} className={styles.skillBigIcon} />}
                  <h3 className={styles.skillBigTitle}>{skill.title}</h3>
                  <ul className={`${styles.skillBigList} ${isPortfolio ? styles.skillBigListNoBullet : ""}`}>
                    {skill.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* â”€â”€ What Will You Be Able To Create? â€” no panel, yellow circle behind image â”€â”€ */}
      {handsOnAsFeature && (
        <section className={`container ${styles.createSection}`}>
          <div className={styles.createText}>
            <Mark />
            <h2 className={styles.createTitle}>{handsOnAsFeature.title}</h2>
            {handsOnAsFeature.paragraphs?.[0] && (
              <p className={styles.createLead}>{handsOnAsFeature.paragraphs[0]}</p>
            )}
            {handsOnAsFeature.list && (
              <ul className={styles.createList}>
                {handsOnAsFeature.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
          <div className={styles.createImageWrap}>
            <span className={styles.createYellowCircle} aria-hidden="true" />
            <Photo image={handsOnAsFeature.image} className={styles.createImage} />
          </div>
        </section>
      )}

      {/* â”€â”€ Hands-on Learning + Portfolio (image left, two text blocks right) â”€â”€ */}
      {portfolio && <section className={`container ${styles.handsOnBlock}`}>
        <Photo image={portfolio.image!} className={styles.handsOnImage} />
        <div className={styles.handsOnText}>
          <Mark />
          {portfolio.eyebrow && (
            <div className={styles.handsOnSub}>
              <h2 className={styles.handsOnSubTitle}>{portfolio.eyebrow}</h2>
              {portfolio.paragraphs?.[0] && (
                <p className={styles.handsOnBody}>{portfolio.paragraphs[0]}</p>
              )}
              <ul className={styles.handsOnBullets}>
                {handsOnBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {portfolio.title && (
            <div className={styles.handsOnSub}>
              <h2 className={styles.handsOnSubTitleSmall}>{portfolio.title}</h2>
              {portfolio.paragraphs?.[1] && (
                <p className={styles.handsOnBody}>{portfolio.paragraphs[1]}</p>
              )}
            </div>
          )}
        </div>
      </section>}

      {/* â”€â”€ Career Opportunities (light bg, lavender pills, faint bubbles) â”€â”€ */}
      <section className={styles.careerSection}>
        <div className={styles.careerBubbles} aria-hidden="true">
          {careerBubbles.map(([left, top, size]) => (
            <span key={`${left}${top}`} style={{ left, top, width: size }} />
          ))}
        </div>
        <div className={`container ${styles.careerInner}`}>
          <Mark />
          <h2 className={styles.careerTitle}>{careers.title}</h2>
          <p className={styles.careerSubtitle}>{careers.subtitle}</p>
          <div className={styles.careerPillRows}>
            {careers.rows.map((row, r) => (
              <ul key={r} className={styles.careerPillRow}>
                {row.map((item) => (
                  <li key={item.label} className={styles.careerPill}>
                    {item.label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Who Should Enrol + Form â”€â”€ */}
      <section className={`container ${base.audience}`} style={{ "--list-gap": "16px" } as React.CSSProperties}>
        <div>
          <Mark />
          <h2 className={base.display}>{audience.title}</h2>
          {audience.subtitle && <p className={base.lead}>{audience.subtitle}</p>}
          <DotList items={audience.items} className={base.audienceList} />
          {audience.note && <p style={{ marginTop: 16, paddingLeft: "43px", fontWeight: 700, fontSize: 20 }}>{audience.note}</p>}
        </div>
        <EnrolForm stream={content.name} showLead={false} fixedCentre={centre} />
      </section>

      {/* â”€â”€ Why Choose Naturals ADFT â”€â”€ */}
      <section
        className={`container ${base.why}`}
        style={vars({ "why-w": px(why.imageWidth), "why-gap": px(why.gap), "why-indent": px(why.indent), "list-gap": px(20), "why-list-gap": px(isPortfolio ? 8 : 48) })}
      >
        <Photo image={why.image} className={base.whyImage} />
        <div className={base.whyText}>
          <Mark />
          <h2 className={base.display}>{why.title}</h2>
          {why.subtitle && <p className={base.whySubtitle}>{why.subtitle}</p>}
          <DotList items={why.items} className={base.whyList} />
        </div>
      </section>

      {/* â”€â”€ FAQs â”€â”€ */}
      <section className={base.faqs}>
        <div className="container">
          <h2 className={base.faqTitle}>Frequently Asked Questions</h2>
          <div className={`${base.faqList} ${base.faqListNoLead}`}>
            {faqs.map((faq) => (
              <details key={faq.question} className={base.faq}>
                <summary>
                  {faq.question}
                  <span className={base.faqIcon} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}














