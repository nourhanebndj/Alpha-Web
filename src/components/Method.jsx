import { useTranslation } from "react-i18next";

export default function Method() {
  const { t } = useTranslation();
  return (
    <section id="methode">
      <div className="wrap">
        <h2>{t("method.title")}</h2>
        <ol className="steps">
          {t("method.list", { returnObjects: true }).map((s, i) => (
            <li key={s.title}>
              <span className="num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
