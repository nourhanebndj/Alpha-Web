import { useTranslation } from "react-i18next";
import { GOOGLE_PROFILE, GOOGLE_SNAPSHOT } from "../data/content";

export default function Hero() {
  const { t, i18n } = useTranslation();
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>{t("hero.title")}</h1>
        <p>{t("hero.text")}</p>
        <div className="cta">
          <a className="btn" href="#devis">
            {t("hero.ctaQuote")}
          </a>
          <a className="link" href="#realisations">
            {t("hero.ctaWork")}
          </a>
        </div>
        <a className="hero-google" href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer">
          <span className="stars" aria-hidden="true">
            ★★★★★
          </span>{" "}
          {t("hero.google", { rating: GOOGLE_SNAPSHOT.rating.toLocaleString(i18n.language), count: GOOGLE_SNAPSHOT.count })}
        </a>
      </div>
      <div className="window">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <img src="/images/hero/legourmettlemcen-ordinateur.webp" alt={t("projects.list.2.alt")} width="1360" height="850" fetchpriority="high" />
      </div>
    </section>
  );
}
