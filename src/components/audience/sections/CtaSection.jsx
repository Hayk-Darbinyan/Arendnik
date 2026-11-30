export function CtaSection({ role, t, tel, isCommunity, onContact }) {
  return (
    <section className="experience-cta" id="experience-contact">
      <div>
        <h2>{role.ctaTitle}</h2>
        {role.ctaCopy && <p>{role.ctaCopy}</p>}
      </div>
      {isCommunity ? (
        <a className="experience-button experience-button-light" href="#pricing">
          {t.contact}
          <span>↗</span>
        </a>
      ) : (
        <button className="experience-button experience-button-light" type="button" onClick={onContact}>
          {t.contact}
          <span>↗</span>
        </button>
      )}
    </section>
  );
}

export default CtaSection;
