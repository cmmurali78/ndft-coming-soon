import Image from "next/image";
import { Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";
import CampaignChrome from "@/components/ui/CampaignChrome";
import EnrolForm, { type FixedCentre } from "@/components/sections/EnrolForm";
import type {
  CourseCardGrid,
  CourseColumn,
  CourseFeature,
  CourseHandsOn,
  CourseHybrid,
  CourseLearn,
  CoursePageContent,
  CourseStat,
  ImageAsset,
  RichText,
} from "@/lib/types";
import styles from "./CoursePage.module.css";

const dotColors = ["var(--yellow)", "var(--pink)", "var(--blue)"];

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const px = (value: number | undefined) => (value === undefined ? undefined : `${value}px`);

/** Builds an inline style of CSS custom properties, skipping unset values. */
function vars(entries: Record<string, string | undefined>): Vars {
  const style: Vars = {};
  for (const [key, value] of Object.entries(entries)) if (value !== undefined) style[`--${key}`] = value;
  return style;
}

/** Renders **bold** runs inside a copy string. */
function Rich({ text }: { text: RichText }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;
}

function Mark({ className }: { className?: string }) {
  return <Image src="/icons/mode.svg" alt="" width={113} height={48} className={`${styles.mark} ${className ?? ""}`} />;
}

/**
 * Uncropped original framed with CSS: the wrapper takes the design frame's aspect ratio (or an
 * explicit box via `className`), and the image either covers it centred (Figma "Fill") or is
 * scaled/offset to show exactly the Figma crop region.
 */
function Photo({
  image,
  className,
  sizes,
  style,
  unoptimized,
  preload,
}: {
  image: ImageAsset;
  className?: string;
  sizes?: string;
  style?: CSSProperties;
  unoptimized?: boolean;
  preload?: boolean;
}) {
  const { frame, crop, flipX } = image;
  const imgStyle: CSSProperties = {
    ...(crop && {
      position: "absolute",
      maxWidth: "none",
      width: `${100 / crop[2]}%`,
      height: `${100 / crop[3]}%`,
      left: `${(-crop[0] / crop[2]) * 100}%`,
      top: `${(-crop[1] / crop[3]) * 100}%`,
    }),
    ...(flipX && { transform: "scaleX(-1)" }),
  };
  return (
    <div
      className={`${styles.photo} ${className ?? ""}`}
      style={{ ...(frame ? { aspectRatio: `${frame.width} / ${frame.height}` } : {}), ...style }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className={styles.photoImg}
        style={imgStyle}
        unoptimized={unoptimized}
        preload={preload}
      />
    </div>
  );
}

function DotList({ items, className }: { items: RichText[]; className?: string }) {
  return (
    <ul className={`${styles.dotList} ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={item} style={{ "--dot": dotColors[i % dotColors.length] } as Vars}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

function Copy({ paragraphs, gap, className }: { paragraphs: RichText[]; gap?: number; className?: string }) {
  return (
    <div className={`${styles.copy} ${className ?? ""}`} style={vars({ "copy-gap": px(gap) })}>
      {paragraphs.map((p) => (
        <p key={p}>
          <Rich text={p} />
        </p>
      ))}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  titleSize,
  subtitle,
  subtitleClass,
}: {
  eyebrow?: string;
  title: string;
  titleSize?: "md";
  subtitle?: string;
  subtitleClass?: string;
}) {
  return (
    <div className={styles.centerHead}>
      <Mark />
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={`${styles.display} ${titleSize === "md" ? styles.displayMd : ""}`}>{title}</h2>
      {subtitle && <p className={subtitleClass ?? styles.skillsSubtitle}>{subtitle}</p>}
    </div>
  );
}

function gridVars(grid: CourseCardGrid) {
  return vars({
    "card-w": px(grid.cardWidth),
    "card-h": px(grid.cardHeight),
    "card-gap": px(grid.gap),
    "row-gap": px(grid.rowGap),
    "icon-size": px(grid.iconSize),
    "card-pad": px(grid.padding),
  });
}

/** Rows of icon cards; each row is centred so a shorter last row sits in the middle. */
function CardRows({
  grid,
  rowsClass,
  rowClass,
  cardClass,
  defaultIcon,
  children,
}: {
  grid: CourseCardGrid;
  rowsClass: string;
  rowClass: string;
  cardClass?: string;
  defaultIcon: number;
  children?: ReactNode;
}) {
  const icon = grid.iconSize ?? defaultIcon;
  return (
    <div className={`${rowsClass} ${grid.centered ? styles.cardsCentered : ""}`} style={gridVars(grid)}>
      {children}
      {grid.rows.map((row, r) => (
        <ul key={r} className={rowClass}>
          {row.map((item) => (
            <li key={item.label} className={cardClass}>
              <Image
                src={item.icon}
                alt=""
                width={item.size?.[0] ?? icon}
                height={item.size?.[1] ?? icon}
                className={styles.cardIcon}
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function Columns({ columns }: { columns: CourseColumn[] }) {
  return (
    <div className={styles.columns}>
      {columns.map((column) => (
        <div key={column.title}>
          <h3 className={styles.columnTitle}>{column.title}</h3>
          <DotList items={column.items} className={styles.columnList} />
        </div>
      ))}
    </div>
  );
}

function Stat({ stat }: { stat: CourseStat }) {
  return (
    <div className={styles.stat}>
      <Image src={stat.icon} alt="" width={stat.size[0]} height={stat.size[1]} />
      {stat.text ? (
        <p className={styles.statText} style={vars({ "stat-text-w": px(stat.textWidth) })}>
          {stat.value}
        </p>
      ) : (
        <p className={styles.statValueWrap}>
          {stat.label && <span className={styles.statLabel}>{stat.label}</span>}
          <span className={styles.statValue}>
            {stat.value}
            {stat.unit && <span className={styles.statUnit}> {stat.unit}</span>}
          </span>
        </p>
      )}
    </div>
  );
}

function Feature({ feature, className }: { feature: CourseFeature; className?: string }) {
  const { image, imageSide, eyebrow, title, titleWeight, titleColor, paragraphs, paragraphGap, list, footnote } = feature;
  // List blocks are centred against the photo; plain-copy blocks sit 33px below its top edge.
  const layout = list ? styles.featureCentered : styles.featureTop;
  return (
    <section
      className={`container ${styles.feature} ${imageSide === "left" ? styles.featureImageLeft : ""} ${layout} ${className ?? ""}`}
    >
      <div className={styles.featureText}>
        <Mark />
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2
          className={`${styles.featureTitle} ${titleWeight === 900 ? styles.featureTitleBlack : ""}`}
          style={titleColor ? { color: titleColor } : undefined}
        >
          {title}
        </h2>
        {paragraphs && <Copy paragraphs={paragraphs} gap={paragraphGap} className={styles.featureCopy} />}
        {list && <DotList items={list} className={styles.featureList} />}
        {footnote && (
          <p className={styles.featureFoot}>
            <Rich text={footnote} />
          </p>
        )}
      </div>
      <Photo image={image} sizes="(max-width: 767px) 100vw, 606px" className={styles.featureImage} />
    </section>
  );
}

function Learn({ learn }: { learn: CourseLearn }) {
  return (
    <section className={`container ${styles.skills}`}>
      <SectionHead eyebrow={learn.eyebrow} title={learn.title} titleSize={learn.titleSize} subtitle={learn.subtitle} />
      {learn.kind === "cards" ? (
        <CardRows grid={learn} rowsClass={styles.skillRows} rowClass={styles.skillRow} cardClass={styles.skillCard} defaultIcon={58} />
      ) : (
        <div className={styles.learnColumns}>
          <Columns columns={learn.columns} />
        </div>
      )}
    </section>
  );
}

const bubbles: [left: string, top: number, size: number][] = [
  ["calc(50% + 509px)", 90, 269],
  ["calc(50% + 493px)", 453, 166],
  ["calc(50% - 832px)", 237, 397],
  ["calc(50% - 532px)", 44, 144],
  ["calc(50% + 388px)", 324, 118],
  ["calc(50% + 441px)", 96, 48],
  ["calc(50% - 338px)", 239, 48],
];

function Hybrid({ hybrid }: { hybrid: CourseHybrid }) {
  const lines = hybrid.title;
  const perRow = hybrid.perRow ?? (hybrid.wide ? 4 : 3);
  return (
    <section className={`${styles.hybrid} ${hybrid.wide ? styles.hybridWide : ""}`}>
      <div className={styles.bubbles} aria-hidden="true">
        {bubbles.map(([left, top, size]) => (
          <span key={`${left}${top}`} style={{ left, top, width: size }} />
        ))}
      </div>
      <div className={`container ${styles.hybridInner}`}>
        <Mark />
        <p className={styles.hybridLabel}>{hybrid.label}</p>
        <h2 className={`${styles.display} ${styles.hybridTitle}`}>
          {lines.map((line, i) => {
            const isLast = i === lines.length - 1;
            // Only the accented line gets a span; the others inherit the dark heading colour.
            return hybrid.accentLast && isLast ? (
              <span key={line} className={styles.hybridAccent}>
                {line}
              </span>
            ) : (
              <Fragment key={line}>
                {line}
                {!isLast && <br />}
              </Fragment>
            );
          })}
        </h2>
        <p className={styles.hybridLead}>
          <Rich text={hybrid.lead} />
        </p>
        <ul className={styles.hybridCards} style={vars({ "per-row": String(perRow) })}>
          {hybrid.cards.map((card) => (
            <li key={card.title}>
              <Image src={card.icon} alt="" width={62} height={62} />
              <h3>
                {card.title}
                {card.subtitle && <small>{card.subtitle}</small>}
              </h3>
              <p>{card.text}</p>
            </li>
          ))}
        </ul>
        <p className={styles.hybridFoot}>{hybrid.foot}</p>
      </div>
    </section>
  );
}

function HandsOn({ handsOn }: { handsOn: CourseHandsOn }) {
  if (handsOn.kind === "feature") return <Feature feature={handsOn} className={styles.handsOnFeature} />;

  if (handsOn.kind === "columns") {
    return (
      <section className={styles.band}>
        <div className="container">
          <SectionHead title={handsOn.title} subtitle={handsOn.subtitle} subtitleClass={styles.bandSubtitle} />
          <div className={styles.bandColumns}>
            <Columns columns={handsOn.columns} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container">
      <CardRows grid={handsOn} rowsClass={styles.projects} rowClass={styles.projectRow} defaultIcon={50}>
        <Mark className={styles.projectsMark} />
        <h2 className={styles.projectsTitle}>{handsOn.title ?? "Hands-on Learning & Projects"}</h2>
        <p className={styles.projectsSubtitle}>{handsOn.subtitle}</p>
      </CardRows>
    </section>
  );
}

/** CSS mask placing an SVG shape (design px, relative to the photo box) as percentages, so it scales with the box. */
function maskStyle(mask: NonNullable<CoursePageContent["hero"]["mask"]>, box: CoursePageContent["hero"]["imageBox"]): CSSProperties {
  const pos = (offset: number, outer: number, inner: number) => (outer === inner ? 0 : (offset / (outer - inner)) * 100);
  const value = `url(${mask.src}) ${pos(mask.left, box.width, mask.width)}% ${pos(mask.top, box.height, mask.height)}% / ${
    (mask.width / box.width) * 100
  }% ${(mask.height / box.height) * 100}% no-repeat`;
  return { mask: value, WebkitMask: value };
}

export default function CoursePage({ content, centre }: { content: CoursePageContent; centre?: FixedCentre }) {
  const { hero, stats, overview, learn, hybrid, handsOn, features, portfolio, careers, audience, why, faqs } = content;
  const box = hero.imageBox;
  const heroHeight = hero.height ?? 437;

  const spacing = content.spacing ?? {};
  const pageVars = vars({
    "list-gap": px(content.listGap),
    "hero-h": px(heroHeight),
    // Taller (533px) heroes tuck 44px under the stats bar; the 437px ones 50px.
    "stats-overlap": px(heroHeight > 437 ? 44 : 50),
    ...Object.fromEntries(Object.entries(spacing).map(([key, value]) => [`gap-${key}`, px(value)])),
  });

  return (
    <div className={`theme-${content.theme} ${styles.page}`} style={pageVars}>
      {centre && <CampaignChrome />}
      {/* ---------- Hero ---------- */}
      <section className={styles.hero}>
        <Photo
          image={{ ...hero.image, frame: undefined }}
          className={`${styles.heroImage} ${hero.mask ? styles.heroMasked : ""} ${
            // Photos that reach the 1440px frame's right edge in Figma stay pinned to the screen edge on wider screens.
            box.left + box.width >= 1440 ? styles.heroImagePinned : ""
          }`}
          style={{
            ...vars({
              "image-left": px(box.left),
              "image-top": px(box.top),
              "image-w": px(box.width),
              "image-h": px(box.height),
            }),
            ...(hero.mask ? maskStyle(hero.mask, box) : {}),
          }}
          // Hero photos are transparent cut-outs; Next's optimiser would flatten their alpha.
          unoptimized
          preload
        />
        <div
          className={`container ${styles.heroInner}`}
          style={vars({
            "content-top": px(hero.contentTop),
            "title-w": px(hero.titleWidth),
            "desc-w": px(hero.descriptionWidth),
            "gap-tagline": px(hero.gaps?.tagline),
            "gap-desc": px(hero.gaps?.description),
            "gap-cta": px(hero.gaps?.cta),
          })}
        >
          <h1 className={styles.heroTitle}>
            {hero.title}
            {hero.highlight && <span> {hero.highlight}</span>}
          </h1>
          {hero.tagline && <p className={styles.heroTagline}>{hero.tagline}</p>}
          {hero.description && <p className={styles.heroText}>{hero.description}</p>}
          <a href="#enrol" className={`btn btn--white ${styles.heroCta}`}>
            Enquire Now
          </a>
        </div>
      </section>

      <div className={`container ${styles.statsWrap}`}>
        <div className={styles.stats}>
          {stats.map((stat) => (
            <Stat key={stat.value} stat={stat} />
          ))}
        </div>
      </div>

      {/* ---------- Programme overview ---------- */}
      <section className={`container ${styles.overview}`}>
        <Photo image={overview.image} sizes="(max-width: 767px) 100vw, 606px" className={styles.overviewImage} />
        <div className={styles.overviewText}>
          <Mark />
          <p className={styles.eyebrow}>Programme Overview</p>
          {overview.title && <h2 className={styles.overviewTitle}>{overview.title}</h2>}
          <Copy paragraphs={overview.paragraphs} gap={overview.paragraphGap} className={styles.overviewCopy} />
        </div>
      </section>

      <Learn learn={learn} />
      {hybrid && <Hybrid hybrid={hybrid} />}
      <HandsOn handsOn={handsOn} />
      {features?.map((feature) => (
        <Feature key={feature.title} feature={feature} />
      ))}
      {portfolio && <Feature feature={portfolio} />}

      {/* ---------- Careers ---------- */}
      <section className={`container ${styles.careers} ${careers.centeredHead ? styles.careersCentered : ""}`}>
        <Mark />
        {careers.eyebrow && <p className={`${styles.eyebrow} ${styles.careersEyebrow}`}>{careers.eyebrow}</p>}
        <h2 className={styles.display}>{careers.title}</h2>
        <p className={styles.lead}>{careers.subtitle}</p>
        <CardRows grid={careers} rowsClass={styles.careerRows} rowClass={styles.careerRow} defaultIcon={50} />
      </section>

      {/* ---------- Who should enrol + form ---------- */}
      <section className={`container ${styles.audience}`}>
        <div>
          <Mark />
          <h2 className={styles.display}>{audience.title}</h2>
          {audience.subtitle && <p className={styles.lead}>{audience.subtitle}</p>}
          <DotList items={audience.items} className={styles.audienceList} />
        </div>
        <EnrolForm stream={content.name} fixedCentre={centre} />
      </section>

      {/* ---------- Why choose ---------- */}
      <section
        className={`container ${styles.why} ${why.centered ? styles.whyCentered : ""}`}
        style={vars({ "why-w": px(why.imageWidth), "why-gap": px(why.gap), "why-indent": px(why.indent) })}
      >
        <Photo image={why.image} sizes="(max-width: 767px) 100vw, 458px" className={styles.whyImage} />
        <div className={styles.whyText}>
          <Mark />
          <h2 className={styles.display}>{why.title}</h2>
          {why.subtitle && <p className={styles.whySubtitle}>{why.subtitle}</p>}
          <DotList items={why.items} className={styles.whyList} />
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section className={styles.faqs}>
        <div className="container">
          <h2 className={styles.faqTitle}>FAQs</h2>
          {content.faqLead && <p className={styles.faqLead}>{content.faqLead}</p>}
          <div className={`${styles.faqList} ${content.faqLead ? "" : styles.faqListNoLead}`}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faq}>
                <summary>
                  {faq.question}
                  <span className={styles.faqIcon} aria-hidden="true" />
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
