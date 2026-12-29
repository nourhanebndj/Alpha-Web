import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { GOOGLE_PROFILE, GOOGLE_SNAPSHOT } from "../data/content";

function Stars({ value, label }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={value >= i - 0.25 ? "" : "off"} aria-hidden="true">
          ★
        </i>
      ))}
    </span>
  );
}

// Vrais avis de la fiche Google. Affiche le relevé GOOGLE_SNAPSHOT, puis les avis à jour
// renvoyés par /api/google-reviews quand la clé Google est configurée sur Vercel.
export default function GoogleReviews() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [data, setData] = useState(GOOGLE_SNAPSHOT);

  useEffect(() => {
    let alive = true;
    fetch(`/api/google-reviews?lang=${lang}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => alive && typeof d.rating === "number" && setData(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [lang]);

  const number = (value) => value.toLocaleString(lang, { maximumFractionDigits: 1 });
  const starsLabel = (value) => t("reviews.stars", { rating: number(value) });
  const { reviews } = data;

  return (
    <section id="avis" className="tint">
      <div className="wrap">
        <div className="reviews-top">
          <h2>{t("reviews.title")}</h2>
          <div className="score">
            <b dir="ltr">{t("reviews.score", { rating: number(data.rating) })}</b>
            <div>
              <Stars value={data.rating} label={starsLabel(data.rating)} />
              <span>{t("reviews.count", { count: data.count })}</span>
            </div>
          </div>
        </div>

        {reviews.length > 0 && (
          <div className={reviews.length === 1 ? "bubbles one" : "bubbles"}>
            {reviews.map((r, i) => (
              <figure key={i}>
                <blockquote dir="auto" lang={r.date ? "fr" : undefined}>
                  {r.text}
                </blockquote>
                <figcaption>
                  {r.photo ? (
                    <img src={r.photo} alt="" width="56" height="56" loading="lazy" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="initial" aria-hidden="true">
                      {r.author.charAt(0)}
                    </span>
                  )}
                  <div>
                    {r.authorUrl ? (
                      <a href={r.authorUrl} target="_blank" rel="noopener noreferrer">
                        <bdi>{r.author}</bdi>
                      </a>
                    ) : (
                      <b>
                        <bdi>{r.author}</bdi>
                      </b>
                    )}
                    <small>{r.time || new Date(r.date).toLocaleDateString(lang, { month: "long", year: "numeric" })}</small>
                  </div>
                  <Stars value={r.rating} label={starsLabel(r.rating)} />
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="cta">
          <a className="btn" href={data.url || GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer">
            {t("reviews.all")}
          </a>
          <a className="btn line" href={data.writeUrl || GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer">
            {t("reviews.write")}
          </a>
        </div>
      </div>
    </section>
  );
}
