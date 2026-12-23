import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoursePage from "@/components/pages/CoursePage";
import FashionIllustrationCoursePage from "@/components/pages/FashionIllustrationCoursePage";
import { coursesForStream, findCourse } from "@/lib/content/courses";
import { centreLandingCourseSlugs, centreLandings, findCentreLanding } from "@/lib/content/centre-landing";

const STREAM = "/fashion-design";

/** Courses that use the certificate-style template (the diplomas use the standard CoursePage). */
const fashionCertificateSlugs = [
  "certificate-fashion-illustration-creative-rendering",
  "professional-certificate-clo-3d",
  "certificate-fashion-portfolio-design",
  "certificate-textile-embellishments-creative-embroidery",
];

type Params = Promise<{ course: string; centre: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return coursesForStream(STREAM)
    .filter((course) => centreLandingCourseSlugs[STREAM].includes(course.slug))
    .flatMap((course) => centreLandings.map((c) => ({ course: course.slug, centre: c.slug })));
}

async function resolve(params: Params) {
  const { course: courseSlug, centre: centreSlug } = await params;
  const course = centreLandingCourseSlugs[STREAM].includes(courseSlug) ? findCourse(STREAM, courseSlug) : undefined;
  const centre = findCentreLanding(centreSlug);
  return course && centre ? { course, centre } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  return {
    title: `${found.course.name} - ${found.centre.centre} | Naturals ADFT`,
    description: found.course.metaDescription,
  };
}

export default async function FashionCourseCentre({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) notFound();
  const { course, centre } = found;
  if (fashionCertificateSlugs.includes(course.slug)) {
    return <FashionIllustrationCoursePage content={course} centre={centre} />;
  }
  return <CoursePage content={course} centre={centre} />;
}
