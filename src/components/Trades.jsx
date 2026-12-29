import { useTranslation } from "react-i18next";
import Head from "./Head";
import Icon from "./Icon";
import { TRADE_ICONS } from "../data/content";

export default function Trades() {
  const { t } = useTranslation();
  return (
    <section id="metiers">
      <div className="wrap">
        <Head title={t("trades.title")} text={t("trades.text")} />
        <div className="trades">
          {t("trades.list", { returnObjects: true }).map((x, i) => (
            <article key={x.title}>
              <Icon path={TRADE_ICONS[i]} />
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
