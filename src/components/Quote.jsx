import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Icon from "./Icon";
import { CONTACT, QUOTE } from "../data/content";

const EMPTY = { step: 0, type: null, needs: [], deadline: null, name: "", details: "" };

function Choice({ kind, name, checked, onChange, children, className = "" }) {
  return (
    <label className={`qo ${className}`}>
      <input type={kind} name={name} checked={checked} onChange={onChange} />
      {children}
    </label>
  );
}

export default function Quote() {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState(EMPTY);
  const panel = useRef(null);
  const heading = useRef(null);
  const moved = useRef(false);

  const { step, type, needs, deadline, name, details } = form;
  const project = QUOTE.types.find((p) => p.id === type);

  const update = (changes) => setForm((f) => ({ ...f, ...changes }));
  const go = (to) => {
    moved.current = true;
    update({ step: to });
  };
  // Les besoins proposés dépendent du projet : on repart de zéro si le projet change
  const chooseType = (id) => id !== type && update({ type: id, needs: [] });
  const toggleNeed = (id) => update({ needs: needs.includes(id) ? needs.filter((n) => n !== id) : [...needs, id] });

  // À chaque étape : focus sur le titre et retour en haut du bloc
  useEffect(() => {
    if (!moved.current) return;
    heading.current.focus({ preventScroll: true });
    if (panel.current.getBoundingClientRect().top < 80) panel.current.scrollIntoView({ block: "start" });
  }, [step]);

  const rows = type
    ? [
        [t("quote.project"), t(`quote.types.${type}.title`)],
        [t("quote.needs"), needs.length ? project.needs.filter((n) => needs.includes(n)).map((n) => t(`quote.needList.${n}`)).join(i18n.language === "ar" ? "، " : ", ") : t("quote.undecided")],
        [t("quote.deadline"), deadline ? t(`quote.deadlines.${deadline}`) : t("quote.undecided")],
      ]
    : [];

  const message = [
    t("quote.message"),
    "",
    ...rows.map(([label, value]) => `• ${label} : ${value}`),
    ...(details.trim() ? ["", details.trim()] : []),
    ...(name.trim() ? ["", name.trim()] : []),
  ].join("\n");

  return (
    <section id="devis">
      <div className="wrap">
        <h2>{t("quote.title")}</h2>

        <div className="qbox" ref={panel}>
          <div className="qsteps" role="group" aria-label={t("quote.stepsLabel")}>
            {t("quote.steps", { returnObjects: true }).map((label, i) => (
              <button type="button" key={label} className={i <= step ? "done" : ""} aria-current={i === step ? "step" : undefined} disabled={!type && i > 0} onClick={() => go(i)}>
                {i + 1}. {label}
              </button>
            ))}
          </div>

          <div className="qstep">
            <h3 ref={heading} tabIndex={-1} id="q-heading">
              {t(`quote.headings.${step}`)}
            </h3>

            {step === 0 && (
              <div className="qtypes" role="radiogroup" aria-labelledby="q-heading">
                {QUOTE.types.map((p) => (
                  <Choice key={p.id} kind="radio" name="q-type" className="qtype" checked={type === p.id} onChange={() => chooseType(p.id)}>
                    <Icon path={p.icon} />
                    <span>
                      <b>{t(`quote.types.${p.id}.title`)}</b>
                      <small>{t(`quote.types.${p.id}.text`)}</small>
                    </span>
                  </Choice>
                ))}
              </div>
            )}

            {step === 1 && (
              <>
                <p>{t("quote.multiple")}</p>
                <div className="qchips" role="group" aria-labelledby="q-heading">
                  {project.needs.map((n) => (
                    <Choice key={n} kind="checkbox" name={`q-${n}`} checked={needs.includes(n)} onChange={() => toggleNeed(n)}>
                      <span>{t(`quote.needList.${n}`)}</span>
                    </Choice>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="qchips" role="radiogroup" aria-labelledby="q-heading">
                  {QUOTE.deadlines.map((id) => (
                    <Choice key={id} kind="radio" name="q-deadline" checked={deadline === id} onChange={() => update({ deadline: id })}>
                      <span>{t(`quote.deadlines.${id}`)}</span>
                    </Choice>
                  ))}
                </div>
                <div className="qfields">
                  <label>
                    {t("quote.name")}
                    <input type="text" dir="auto" autoComplete="name" maxLength={80} value={name} onChange={(e) => update({ name: e.target.value })} />
                  </label>
                  <label>
                    {t("quote.details")}
                    <input type="text" dir="auto" maxLength={600} placeholder={t("quote.detailsHint")} value={details} onChange={(e) => update({ details: e.target.value })} />
                  </label>
                </div>
                <dl>
                  {rows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>

          <div className="qnav">
            {step > 0 && (
              <button type="button" className="btn line quiet" onClick={() => go(step - 1)}>
                {t("quote.back")}
              </button>
            )}
            {step < 2 ? (
              <button type="button" className="btn" disabled={!type} onClick={() => go(step + 1)}>
                {t("quote.next")}
              </button>
            ) : (
              <a className="btn" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
                {t("quote.send")}
              </a>
            )}
          </div>
        </div>
        <p className="qnote">{t("quote.note")}</p>
      </div>
    </section>
  );
}
