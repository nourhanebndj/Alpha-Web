// En-tête de section : titre, puis texte d'introduction.
export default function Head({ title, text }) {
  return (
    <div className="head">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
