export const LANGUAGE_LABELS = {
  hy: "Հայ",
  en: "EN",
  ru: "Ру",
};

export function LanguageControl({ lang, onLanguageChange }) {
  return (
    <div className="experience-languages" aria-label="Change language">
      {["hy", "en", "ru"].map((language) => (
        <button
          key={language}
          type="button"
          className={language === lang ? "active" : ""}
          aria-pressed={language === lang}
          onClick={() => onLanguageChange(language)}
        >
          {LANGUAGE_LABELS[language]}
        </button>
      ))}
    </div>
  );
}

export default LanguageControl;
