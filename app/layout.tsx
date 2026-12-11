import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./styles.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Script from "next/script";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.naturalsadft.com"),
  title: "Naturals ADFT – Academy of Design, Fashion & Technology",
  description:
    "Naturals ADFT, Academy of Design, Fashion & Technology. We offer professional fashion design, interior design and digital design courses with studio-based learning, practical training and AI-powered creative skills.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "m6ARd_EdnEIB9c7HUyvFCK3mLXCsEYrI2Phqs661eW0",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://www.naturalsadft.com/#organization",
  name: "Naturals ADFT",
  legalName: "Academy of Design, Fashion & Technology",
  url: "https://www.naturalsadft.com/",
  description:
    "Naturals ADFT offers education and practical training in fashion and costume design, interior and spatial design, and digital and creative media.",
  email: "info@naturalsadft.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Door No. 34-A, New No. 27, Third Floor, Plot No. 58, 1st Main Road, Gandhi Nagar, Adyar",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600020",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Fashion Design",
    "Costume Design",
    "Interior Design",
    "Spatial Design",
    "Digital Design",
    "Creative Media",
    "Fashion Technology",
  ],
  sameAs: [
    "https://www.instagram.com/naturalsadft",
    "https://www.linkedin.com/company/naturals-academy-of-design-fashion-technologies-nadft/",
    "https://www.facebook.com/share/1E6ENagk45/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WW93JVXX"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GTM-WW93JVXX');
          `}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
