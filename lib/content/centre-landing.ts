/** Fashion-design courses that also get per-centre landing links. */
export const centreLandingCourseSlugs = [
  "certificate-fashion-illustration-creative-rendering",
  "professional-certificate-clo-3d",
  "certificate-fashion-portfolio-design",
  "certificate-textile-embellishments-creative-embroidery",
];

export type CentreLanding = { slug: string; centre: string; state: string; city: string };

/** Centre values match the options in EnrolForm so the enquiry data stays consistent. */
export const centreLandings: CentreLanding[] = [
  { slug: "adyar-chennai", centre: "Adyar, Chennai", state: "Tamil Nadu", city: "Chennai" },
  { slug: "basaveshwar-nagar-bangalore", centre: "Basaveshwara Nagar, Bengaluru", state: "Karnataka", city: "Bengaluru" },
];

export const findCentreLanding = (slug: string) => centreLandings.find((c) => c.slug === slug);
