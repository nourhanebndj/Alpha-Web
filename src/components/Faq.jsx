import { useTranslation } from "react-i18next";

export default function Faq() {
  const { t } = useTranslation();
  return (
    <section id="faq" className="tint">
      <div className="wrap">
        <h2>{t("faq.title")}</h2>
        <div className="faq">
          {t("faq.list", { returnObjects: true }).map((f) => (
            <article key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
