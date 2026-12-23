import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact Us | Naturals ADFT",
  description:
    "Get in touch with Naturals ADFT. Reach out for admissions, franchise opportunities, or any general enquiry.",
  alternates: { canonical: "/contact" },
};

const contactDetails: { label: string; value: string; phone?: { display: string; tel: string } }[] = [
  {
    label: "Naturals ADFT – Adyar, Chennai",
    value:
      "Door No. 34-A, New No. 27, Third Floor, Plot No. 58, 1st Main Road, Gandhi Nagar, Adyar, Chennai – 600 020, Tamil Nadu, India.",
    phone: { display: "+91 80980 04004", tel: "+918098004004" },
  },
  {
    label: "Naturals ADFT – Basaveshwar Nagar, Bengaluru",
    value: "471, 3rd Floor, 3rd Block, 3rd Stage, Basaveshwar Nagar, Bengaluru – 560 079, Karnataka, India.",
    phone: { display: "+91 96118 24466", tel: "+919611824466" },
  },
  {
    label: "Corporate Office",
    value: "129, Sterling Road, Nungambakkam, Chennai – 600 034, Tamil Nadu, India.",
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <SectionHeading
          title="Contact Us"
          subtitle="We'd love to hear from you. Fill in the form or reach us directly."
          mark="lg"
        />
      </section>

      <section className={`container ${styles.body}`}>
        <div className={styles.info}>
          <h2 className={styles.infoHeading}>Reach Us</h2>
          <ul className={styles.details}>
            {contactDetails.map(({ label, value, phone }) => (
              <li key={label} className={styles.detail}>
                <span className={styles.detailLabel}>{label}</span>
                <span className={styles.detailValue}>{value}</span>
                {phone && (
                  <span className={styles.detailValue}>
                    <strong>Phone:</strong>{" "}
                    <a href={`tel:${phone.tel}`} className={styles.detailValue}>
                      {phone.display}
                    </a>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
