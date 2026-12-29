import { useTranslation } from "react-i18next";
import Head from "./Head";

export default function Services() {
  const { t } = useTranslation();
  return (
    <section id="services">
      <div className="wrap">
        <Head title={t("services.title")} text={t("services.text")} />
        <div className="services">
          {t("services.list", { returnObjects: true }).map((s) => (
            <article key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
