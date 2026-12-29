import { useTranslation } from "react-i18next";
import { CONTACT } from "../data/content";

// Suivi après la mise en ligne.
export default function Care() {
  const { t } = useTranslation();
  return (
    <section id="suivi">
      <div className="wrap">
        <div className="care">
          <div className="care-lead">
            <h2>{t("care.title")}</h2>
            <a className="btn dark" href={CONTACT.tel}>
              {t("care.cta")}
            </a>
          </div>
          <ul>
            {t("care.list", { returnObjects: true }).map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
