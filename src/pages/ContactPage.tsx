import { useEffect, useState } from "react";
import { usePageTitle } from "../lib/usePageTitle";
import "../components/redesign/redesign.css";

const EMAIL = "joeydodd@gmail.com";

const ELSEWHERE = [
  { label: "ArtStation", href: "https://joeydodd.artstation.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joey-dodd-014b9961/" },
  { label: "Instagram", href: "https://instagram.com/joeydoddart" },
];

type FormState = { name: string; email: string; subject: string; message: string };

export default function ContactPage() {
  const [opened, setOpened] = useState(false);
  const [formData, setFormData] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  usePageTitle("Contact");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!formData.name.trim()) next.name = "Please add your name.";
    if (!formData.email.trim()) next.email = "Please add your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = "That email doesn’t look right.";
    if (!formData.message.trim()) next.message = "Please add a message.";
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      const first = Object.keys(next)[0];
      event.currentTarget.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    setErrors({});
    const subject = encodeURIComponent(formData.subject || `Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as keyof FormState;
    setFormData((current) => ({ ...current, [name]: event.target.value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  return (
    <div className="redesign rd-contact-page">
      <section className="rd-shell rd-contact-hero" aria-labelledby="contact-heading">
        <p className="rd-eyebrow">Contact</p>
        <h1 id="contact-heading">
          Let’s talk<span className="rd-period rd-period-accent">.</span>
        </h1>
        <p className="rd-index-intro">
          Have a project in mind or want to collaborate? I’d love to hear from you.
        </p>
      </section>

      <div className="rd-shell rd-contact-grid">
        <div className="rd-contact-direct">
          <p className="rd-eyebrow">Email</p>
          <a className="rd-contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <div className="rd-contact-form-wrap">
          {opened ? (
            <div className="rd-contact-done" role="status">
              <p className="rd-eyebrow">Almost there</p>
              <h2>
                Your draft is ready<span className="rd-period rd-period-accent">.</span>
              </h2>
              <p>
                It should be open in your email app now; press send there. If nothing opened, write to me directly at{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
              <button type="button" className="rd-text-link" onClick={() => setOpened(false)}>
                Back to the form
              </button>
            </div>
          ) : (
            <form className="rd-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className="rd-form-row">
                <Field id="name" label="Name" value={formData.name} onChange={handleChange} error={errors.name} required autoComplete="name" />
                <Field id="email" label="Email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required autoComplete="email" />
              </div>
              <Field id="subject" label="Subject" value={formData.subject} onChange={handleChange} placeholder="What’s this about?" />
              <Field
                id="message"
                label="Message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                required
                multiline
                placeholder="Tell me about your project…"
              />
              <div className="rd-form-submit">
                <button type="submit" className="rd-contact">
                  Open email draft
                </button>
                <p>
                  Opens a draft in your email app, ready to send. Using webmail instead?{" "}
                  <CopyEmail />
                </p>
              </div>
            </form>
          )}
        </div>

        <aside className="rd-contact-more" aria-label="Elsewhere">
          <p className="rd-eyebrow">Elsewhere</p>
          <ul className="rd-contact-links">
            {ELSEWHERE.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="rd-eyebrow rd-contact-label">Based in</p>
          <p className="rd-contact-place">Peoria, Illinois · Working everywhere</p>
        </aside>
      </div>
    </div>
  );
}

/** Copies the address for visitors whose email lives in a browser tab, not an app. */
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="rd-copy-email"
      onClick={() => {
        navigator.clipboard
          ?.writeText(EMAIL)
          .then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
          })
          .catch(() => {});
      }}
    >
      {copied ? "Address copied" : "Copy my address"}
      <span className="rd-sr-only" role="status">
        {copied ? `${EMAIL} copied to the clipboard` : ""}
      </span>
    </button>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required = false,
  type = "text",
  multiline = false,
  placeholder,
  autoComplete,
}: {
  id: keyof FormState;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  type?: string;
  multiline?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  const shared = {
    id,
    name: id,
    value,
    onChange,
    placeholder,
    "aria-required": required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
  return (
    <div className={`rd-field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {multiline ? <textarea rows={6} {...shared} /> : <input type={type} autoComplete={autoComplete} {...shared} />}
      {error && (
        <p id={`${id}-error`} className="rd-field-error">
          {error}
        </p>
      )}
    </div>
  );
}
