const LABELS = {
  hy: ["Մշակված է ", "Granat"],
  ru: ["Разработано в ", "Granat"],
  en: ["Powered by ", "Granat"],
};

export function GranatCredit({ lang = "en" }) {
  const [prefix, name] = LABELS[lang] || LABELS.en;

  return (
    <span className="granat-credit">
      {prefix}
      <a href="https://www.granat.am/" target="_blank" rel="noopener noreferrer">
        {name}
      </a>
    </span>
  );
}

export default GranatCredit;
