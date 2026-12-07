import { useEffect, useRef, useState } from "react";

const ENDPOINT = "/api/contact.php";
const HONEYPOT_STYLE = { position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" };

export function ContactForm({ copy }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          lang: document.documentElement.lang,
          page: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || response.status);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const note = { sending: copy.sendingNote, sent: copy.sentNote, error: copy.errorNote }[status];

  return (
    <form className="contact-form" onSubmit={submit}>
      <div style={HONEYPOT_STYLE} aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-form-fields">
        <label>
          <span>{copy.firstName}</span>
          <input type="text" name="firstName" autoComplete="given-name" required />
        </label>
        <label>
          <span>{copy.lastName}</span>
          <input type="text" name="lastName" autoComplete="family-name" required />
        </label>
        <label>
          <span>{copy.email}</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          <span>{copy.phone}</span>
          <input type="tel" name="phone" autoComplete="tel" required />
        </label>
      </div>
      <button className="btn contact-form-submit" type="submit" disabled={status === "sending"}>
        {copy.submit}
      </button>
      {note && (
        <p className="contact-form-note" role="status" aria-live="polite">{note}</p>
      )}
    </form>
  );
}

export function ContactFormModal({ copy, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    closeRef.current?.focus();
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="contact-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <button
          ref={closeRef}
          className="contact-modal-close"
          type="button"
          aria-label={copy.close}
          onClick={onClose}
        >
          ×
        </button>
        <h2 id="contact-modal-title">{copy.title}</h2>
        <ContactForm copy={copy} />
      </section>
    </div>
  );
}
