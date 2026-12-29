import { useTranslation } from "react-i18next";

export default function Commitments() {
  const { t } = useTranslation();
  return (
    <section className="tint" id="engagements">
      <div className="wrap split">
        <div>
          <h2>{t("commitments.title")}</h2>
          <p>{t("commitments.text")}</p>
        </div>
        <div className="promises">
          {t("commitments.list", { returnObjects: true }).map((c) => (
            <article key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
