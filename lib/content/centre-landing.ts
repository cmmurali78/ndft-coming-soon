/** Courses that also get per-centre landing links (for paid campaigns), per stream. */
export const centreLandingCourseSlugs: Record<string, string[]> = {
  "/fashion-design": [
    "certificate-fashion-illustration-creative-rendering",
    "professional-certificate-clo-3d",
    "certificate-fashion-portfolio-design",
    "certificate-textile-embellishments-creative-embroidery",
    "advanced-diploma-fashion-costume-design-ai",
    "professional-diploma-fashion-design",
  ],
  "/interior-spatial": [
    "advanced-diploma-interior-spatial-design-ai",
    "professional-diploma-interior-design-space-planning",
  ],
};

export type CentreLanding = { slug: string; centre: string; state: string; city: string };

/** Centre values match the options in EnrolForm so the enquiry data stays consistent. */
export const centreLandings: CentreLanding[] = [
  { slug: "adyar-chennai", centre: "Adyar, Chennai", state: "Tamil Nadu", city: "Chennai" },
  { slug: "basaveshwar-nagar-bangalore", centre: "Basaveshwara Nagar, Bengaluru", state: "Karnataka", city: "Bengaluru" },
];

export const findCentreLanding = (slug: string) => centreLandings.find((c) => c.slug === slug);
