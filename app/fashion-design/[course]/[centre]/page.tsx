import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FashionIllustrationCoursePage from "@/components/pages/FashionIllustrationCoursePage";
import { coursesForStream, findCourse } from "@/lib/content/courses";
import { centreLandingCourseSlugs, centreLandings, findCentreLanding } from "@/lib/content/centre-landing";

const STREAM = "/fashion-design";

type Params = Promise<{ course: string; centre: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return coursesForStream(STREAM)
    .filter((course) => centreLandingCourseSlugs.includes(course.slug))
    .flatMap((course) => centreLandings.map((c) => ({ course: course.slug, centre: c.slug })));
}

async function resolve(params: Params) {
  const { course: courseSlug, centre: centreSlug } = await params;
  const course = centreLandingCourseSlugs.includes(courseSlug) ? findCourse(STREAM, courseSlug) : undefined;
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
  return <FashionIllustrationCoursePage content={found.course} centre={found.centre} />;
}
