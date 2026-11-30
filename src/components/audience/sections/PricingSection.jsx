import { Ic } from "../shared/Icons.jsx";
import { ContactForm } from "../shared/ContactForm.jsx";

export function PricingSection({ source, isCommunity, contactCopy }) {
  return (
    <section className="sec tint" id="pricing">
      <div className="w">
        <h2 className="rv c">{source.priceT}</h2>
        {isCommunity ? (
          <div className="community-pricing rv">
            <div className="community-pricing-copy">
              <h3>{contactCopy.communityTitle}</h3>
              <p>{contactCopy.communityDescription}</p>
            </div>
            <ContactForm copy={contactCopy} />
          </div>
        ) : (
          <div className="pcs">
            {source.price.map(([tag, big, per, sub, note, incl], i) => (
              <article
                key={i}
                className={"pc rv" + (i === 1 ? " hot" : "")}
                style={{ "--i": i }}
              >
                <small>{tag}</small>
                <b>{big}</b>
                {per && <span className="per">{per}</span>}
                {sub && <h3>{sub}</h3>}
                {note && <p>{note}</p>}
                {incl.length > 0 && (
                  <ul>
                    {incl.map((x) => (
                      <li key={x}>
                        <Ic n="check" />
                        {x}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PricingSection;
