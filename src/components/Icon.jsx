// Icône au trait, décrite par son tracé (voir src/data/content.js).
export default function Icon({ path }) {
  return (
    <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d={path} />
    </svg>
  );
}
