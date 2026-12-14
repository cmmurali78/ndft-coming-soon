import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoursePage from "@/components/pages/CoursePage";
import FashionIllustrationCoursePage from "@/components/pages/FashionIllustrationCoursePage";
import { coursesForStream, findCourse } from "@/lib/content/courses";

const STREAM = "/fashion-design";

export const dynamicParams = false;

export function generateStaticParams() {
  return coursesForStream(STREAM).map((course) => ({ course: course.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }): Promise<Metadata> {
  const course = findCourse(STREAM, (await params).course);
  return course ? { title: `${course.name} | Naturals ADFT`, description: course.metaDescription } : {};
}

export default async function FashionCourse({ params }: { params: Promise<{ course: string }> }) {
  const course = findCourse(STREAM, (await params).course);
  if (!course) notFound();
  if (
    course.slug === "certificate-fashion-illustration-creative-rendering" ||
    course.slug === "professional-certificate-clo-3d" ||
    course.slug === "certificate-fashion-portfolio-design" ||
    course.slug === "certificate-textile-embellishments-creative-embroidery"
  ) {
    return <FashionIllustrationCoursePage content={course} />;
  }
  return <CoursePage content={course} />;
}
