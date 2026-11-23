import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoursePage from "@/components/pages/CoursePage";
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
  return <CoursePage content={course} />;
}
