// Per-page <head> tags: title, description, canonical, hreflang, Open Graph.
// Language versions of the same page: English is the plain path, Armenian and Russian add ?lang=hy / ?lang=ru.
export const SITE = "https://arendnik.com";
export const LANGS = ["en", "hy", "ru"];
const OG_LOCALE = { en: "en_US", hy: "hy_AM", ru: "ru_RU" };

export const PAGE_META = {
  en: {
    "/": [
      "Arendnik — property management platform",
      "Arendnik is a property management platform for landlords and condominiums: payments, tenants, lease agreements, maintenance requests and reports in one app.",
    ],
    "/condominium": [
      "Condominium management software | Arendnik",
      "Manage your condominium with Arendnik: residents, payments, maintenance requests, tasks and notifications in one platform.",
    ],
    "/landlord": [
      "Rental property management for landlords | Arendnik",
      "Arendnik helps landlords and property managers manage rentals: properties, tenants, lease agreements, payments and maintenance requests in one app.",
    ],
  },
  hy: {
    "/": [
      "Arendnik — անշարժ գույքի կառավարման հարթակ",
      "Arendnik-ը անշարժ գույքի կառավարման հարթակ է վարձատուների և համատիրությունների համար․ վճարումներ, վարձակալներ, պայմանագրեր, սպասարկման հայտեր և հաշվետվություններ մեկ հավելվածում։",
    ],
    "/condominium": [
      "Համատիրության կառավարման համակարգ | Arendnik",
      "Կառավարեք համատիրությունը Arendnik-ով․ բնակիչներ, վճարումներ, սպասարկման հայտեր, առաջադրանքներ և ծանուցումներ մեկ հարթակում։",
    ],
    "/landlord": [
      "Վարձով տրվող գույքի կառավարում | Arendnik",
      "Arendnik-ը օգնում է վարձատուներին և գույքի կառավարիչներին․ գույքեր, վարձակալներ, պայմանագրեր, վճարումներ և սպասարկման հայտեր մեկ հավելվածում։",
    ],
  },
  ru: {
    "/": [
      "Arendnik — платформа управления недвижимостью",
      "Arendnik — платформа управления недвижимостью для арендодателей и кондоминиумов: платежи, арендаторы, договоры, заявки на обслуживание и отчёты в одном приложении.",
    ],
    "/condominium": [
      "Система управления кондоминиумом | Arendnik",
      "Управляйте кондоминиумом с Arendnik: жители, платежи, заявки на обслуживание, задачи и уведомления на одной платформе.",
    ],
    "/landlord": [
      "Управление арендной недвижимостью | Arendnik",
      "Arendnik помогает арендодателям и управляющим: объекты, арендаторы, договоры аренды, платежи и заявки на обслуживание в одном приложении.",
    ],
  },
};

export const langUrl = (path, lang) => SITE + path + (lang === "en" ? "" : `?lang=${lang}`);

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel, href, hreflang) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

// alternates: { en: url, hy: url, ru: url }; the English one is also x-default.
export function applySeo({ lang, title, description, canonical, alternates, robots = "index, follow" }) {
  document.documentElement.lang = lang;
  document.title = title;
  setMeta("name", "description", description);
  setMeta("name", "robots", robots);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonical);
  setMeta("property", "og:locale", OG_LOCALE[lang]);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setLink("canonical", canonical);
  if (alternates) {
    LANGS.forEach((l) => setLink("alternate", alternates[l], l));
    setLink("alternate", alternates.en, "x-default");
  }
}
