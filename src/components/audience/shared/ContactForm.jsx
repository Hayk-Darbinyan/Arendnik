import { useEffect, useRef } from "react";

export function ContactForm({ copy }) {
  return (
    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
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
      <button className="btn contact-form-submit" type="submit" disabled>
        {copy.submit}
      </button>
      <p className="contact-form-note">{copy.disabledNote}</p>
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
