import logo from "../../../assets/arendnik.png";
import { BrandText } from "../shared/BrandText.jsx";
import { GranatCredit } from "../shared/GranatCredit.jsx";
import { LEGAL_LINKS } from "../../../links.js";

const ANCHORS = ["", "about", "why", "tools", "how", "tenants", "app", "pricing"];

export function PersonaFooter({ source, isCommunity, lang }) {
  return (
    <footer className="ft">
      <div className="w">
        <a href="#top" className="logo">
          <img src={logo} alt="Arendnik" />
        </a>
        <nav>
          {[1, 2, 3, 4, 5, 6, 7].filter((i) => !(isCommunity && i === 1)).map((i) => (
            <a key={i} href={"#" + ANCHORS[i]}>
              <BrandText>{isCommunity && i === 5 ? source.residentNav : source.rooms[i]}</BrandText>
            </a>
          ))}
          {LEGAL_LINKS[lang].map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <small>© <BrandText>Arendnik</BrandText></small>
        <GranatCredit lang={lang} />
      </div>
    </footer>
  );
}

export default PersonaFooter;
