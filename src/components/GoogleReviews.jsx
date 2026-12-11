import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Head from "./Head";
import { GOOGLE_PROFILE, GOOGLE_SNAPSHOT } from "../data/content";

function Stars({ value, label }) {
  return (
    <span className="gstars" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={value >= i - 0.25 ? "on" : value >= i - 0.75 ? "half" : ""} aria-hidden="true">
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
  const [data, setData] = useState(GOOGLE_SNAPSHOT);

  useEffect(() => {
    let alive = true;
    fetch(`/api/google-reviews?lang=${i18n.language}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => alive && typeof d.rating === "number" && setData(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [i18n.language]);

  const starsLabel = (value) => t("reviews.stars", { rating: value.toLocaleString(i18n.language, { maximumFractionDigits: 1 }) });

  return (
    <section id="avis">
      <div className="wrap">
        <Head title={t("reviews.title")} text={t("reviews.text")} />
        <div className="greviews rv">
          {data && (
            <div className="gsum">
              <b className="gscore">{data.rating.toLocaleString(i18n.language, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</b>
              <div>
                <Stars value={data.rating} label={starsLabel(data.rating)} />
                <span>{t("reviews.count", { count: data.count })}</span>
              </div>
            </div>
          )}

          {data?.reviews?.length > 0 && (
            <div className={data.reviews.length === 1 ? "glist one" : "glist"}>
              {data.reviews.map((r, i) => (
                <article className="gcard" key={i}>
                  <div className="ghead">
                    {r.photo ? (
                      <img src={r.photo} alt="" width="44" height="44" loading="lazy" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="gav" aria-hidden="true">
                        {r.author.charAt(0)}
                      </span>
                    )}
                    <div>
                      {r.authorUrl ? (
                        <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" dir="auto">
                          {r.author}
                        </a>
                      ) : (
                        <b dir="auto">{r.author}</b>
                      )}
                      <small>{r.time || new Date(r.date).toLocaleDateString(i18n.language, { month: "long", year: "numeric" })}</small>
                    </div>
                  </div>
                  <Stars value={r.rating} label={starsLabel(r.rating)} />
                  <p dir="auto" lang={r.date ? "fr" : undefined}>{r.text}</p>
                </article>
              ))}
            </div>
          )}

          {data === false && <p className="gempty">{t("reviews.empty")}</p>}

          <div className="gactions">
            <a className="btn" href={data?.url || GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer">
              {t("reviews.all")}
            </a>
            <a className="btn out" href={data?.writeUrl || GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer">
              {t("reviews.write")}
            </a>
          </div>
          {data && <p className="gsource">{t("reviews.source")}</p>}
        </div>
      </div>
    </section>
  );
}
