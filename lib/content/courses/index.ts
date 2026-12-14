import type { CoursePageContent } from "@/lib/types";
import clo3dCertificate from "./clo-3d-certificate";
import fashionPortfolioDesign from "./fashion-portfolio-design";
import textileEmbellishmentsEmbroidery from "./textile-embellishments-embroidery";
import digitalAdvancedDiploma from "./digital-advanced-diploma";
import digitalGraphicDesign from "./digital-graphic-design";
import digitalUiDesign from "./digital-ui-design";
import digitalVfxMotion from "./digital-vfx-motion";
import fashionAdvanced from "./fashion-advanced";
import fashionIllustrationCertificate from "./fashion-illustration-certificate";
import fashionProfessionalCertificate from "./fashion-professional-certificate";
import fashionProfessionalDiploma from "./fashion-professional-diploma";
import interiorAdvancedDiploma from "./interior-advanced-diploma";
import interiorProfessionalDiploma from "./interior-professional-diploma";

/** Every course detail page. Add new courses here; routes are generated per stream. */
export const courses: CoursePageContent[] = [
  fashionAdvanced,
  fashionProfessionalDiploma,
  fashionProfessionalCertificate,
  fashionIllustrationCertificate,
  clo3dCertificate,
  fashionPortfolioDesign,
  textileEmbellishmentsEmbroidery,
  interiorAdvancedDiploma,
  interiorProfessionalDiploma,
  digitalAdvancedDiploma,
  digitalGraphicDesign,
  digitalUiDesign,
  digitalVfxMotion,
];

export function coursesForStream(streamHref: string) {
  return courses.filter((course) => course.streamHref === streamHref);
}

export function findCourse(streamHref: string, slug: string) {
  return courses.find((course) => course.streamHref === streamHref && course.slug === slug);
}

/** URL of a course page. */
export function courseHref(course: CoursePageContent) {
  return `${course.streamHref}/${course.slug}`;
}
