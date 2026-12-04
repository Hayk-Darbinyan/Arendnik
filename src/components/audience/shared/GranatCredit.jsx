const LABELS = {
  hy: ["Մշակված է ", "Granat", "-ի կողմից"],
  ru: ["Разработано в ", "Granat", ""],
  en: ["Powered by ", "Granat", ""],
};

export function GranatCredit({ lang = "en" }) {
  const [prefix, name, suffix] = LABELS[lang] || LABELS.en;

  return (
    <span className="granat-credit">
      {prefix}
      <a href="https://www.granat.am/" target="_blank" rel="noopener noreferrer">
        {name}
      </a>
      {suffix}
    </span>
  );
}

export default GranatCredit;
