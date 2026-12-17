"use client";

import { useState } from "react";
import { submitCourseEnquiry } from "@/lib/enquiries";
import styles from "./EnrolForm.module.css";

const profileOptions = ["Student", "Graduate", "Working Professional", "Career Switcher", "Entrepreneur"];

/** States where ADFT has centres. */
const stateOptions = ["Tamil Nadu", "Karnataka"];

/** Cities per state. */
const citiesByState: Record<string, string[]> = {
  "Tamil Nadu": ["Chennai", "Tiruppur"],
  "Karnataka": ["Bengaluru"],
};

/** ADFT centres — add new centres here. */
const centreOptions = ["Adyar, Chennai", "Basaveshwara Nagar, Bengaluru", "Tiruppur"];

type Status = "idle" | "sending" | "sent" | "error";

function Select({
  name,
  label,
  value,
  options,
  onChange,
  disabled,
}: {
  name: string;
  label: string;
  value?: string;
  options: string[];
  onChange?: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <label className={`${styles.field} ${styles.select}`}>
      <span className="visually-hidden">{label}</span>
      <select
        name={name}
        disabled={disabled}
        {...(onChange ? { value, onChange: (e) => onChange(e.target.value) } : { defaultValue: "" })}
      >
        <option value="" disabled>
          {label}
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
        <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  );
}

export type FixedCentre = { centre: string; state: string; city: string };

export default function EnrolForm({
  stream,
  showLead = true,
  fixedCentre,
}: {
  stream: string;
  showLead?: boolean;
  /** When set, the centre is pre-filled and the state/city/centre selects are hidden. */
  fixedCentre?: FixedCentre;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  const selectState = (value: string) => {
    setState(value);
    setCity("");
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("sending");
    const result = await submitCourseEnquiry(data);
    setStatus(result.ok ? "sent" : "error");
  }

  return (
    <div className={styles.card} id="enrol">
      <h3 className={styles.title}>Enrol Now</h3>
      {showLead && (
        <p className={styles.lead}>
          Get in touch with us to learn more and take the next step in your creative learning journey!
        </p>
      )}

      {status === "sent" ? (
        <div className={styles.success} role="status">
          <strong>Thank you!</strong> Our admissions team will reach out to you shortly about the {stream} programs.
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <input type="hidden" name="stream" value={stream} />
          <div className={styles.row}>
            <label className={styles.field}>
              <span className="visually-hidden">First Name</span>
              <input name="firstName" placeholder="First Name" autoComplete="given-name" required />
            </label>
            <label className={styles.field}>
              <span className="visually-hidden">Last Name</span>
              <input name="lastName" placeholder="Last Name" autoComplete="family-name" required />
            </label>
          </div>
          <label className={styles.field}>
            <span className="visually-hidden">Email</span>
            <input name="email" type="email" placeholder="Email" autoComplete="email" required />
          </label>
          <label className={styles.field}>
            <span className="visually-hidden">Phone Number</span>
            <input name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" pattern="[0-9+ ]{7,16}" title="Digits, spaces and + only" required />
          </label>
          <Select name="profile" label="Profile" options={profileOptions} />
          {fixedCentre ? (
            <>
              <input type="hidden" name="state" value={fixedCentre.state} />
              <input type="hidden" name="city" value={fixedCentre.city} />
              <label className={styles.field}>
                <span className="visually-hidden">Centre</span>
                <input name="centre" value={fixedCentre.centre} readOnly aria-label="Centre" />
              </label>
            </>
          ) : (
            <>
              <Select name="state" label="State" value={state} options={stateOptions} onChange={selectState} />
              <Select
                name="city"
                label={state ? "City" : "City (choose a state first)"}
                value={city}
                options={state ? citiesByState[state] ?? [] : []}
                onChange={setCity}
                disabled={!state}
              />
              <Select name="centre" label="Centre" options={centreOptions} />
            </>
          )}
          {status === "error" && (
            <p className={styles.error} role="alert">
              Sorry, something went wrong sending your details. Please try again in a moment.
            </p>
          )}
          <button type="submit" className={styles.submit} disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
}
