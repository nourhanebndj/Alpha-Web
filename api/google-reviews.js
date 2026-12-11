// Fonction serveur Vercel : renvoie la note et les avis de la fiche Google d'Alpha Web.
// La clé reste côté serveur. Variables à définir dans Vercel (Settings → Environment Variables) :
//   GOOGLE_PLACES_API_KEY  clé Google Cloud avec « Places API (New) » activée
//   GOOGLE_PLACE_ID        identifiant de la fiche (commence souvent par « ChIJ »)
// Google ne fournit que 5 avis au maximum par fiche.

const LANGS = ["fr", "en", "ar"];
const FIELDS = "id,rating,userRatingCount,googleMapsUri,reviews";

export function shapePlace(place) {
  return {
    rating: typeof place.rating === "number" ? place.rating : null,
    count: place.userRatingCount ?? 0,
    url: place.googleMapsUri ?? null,
    writeUrl: place.id ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(place.id)}` : null,
    reviews: (place.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? "",
        authorUrl: r.authorAttribution?.uri ?? null,
        photo: r.authorAttribution?.photoUri ?? null,
        rating: r.rating ?? 0,
        text: r.text?.text ?? r.originalText?.text ?? "",
        time: r.relativePublishTimeDescription ?? "",
      }))
      .filter((r) => r.text),
  };
}

export default async function handler(req, res) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) {
    res.status(503).json({ error: "not_configured" });
    return;
  }

  const lang = LANGS.includes(req.query?.lang) ? req.query.lang : "fr";
  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${lang}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
    });
    if (!response.ok) {
      res.status(502).json({ error: "google_error", status: response.status });
      return;
    }
    // Mis en cache 12 h par Vercel : peu d'appels facturés à Google
    res.setHeader("Cache-Control", "public, s-maxage=43200, stale-while-revalidate=86400");
    res.status(200).json(shapePlace(await response.json()));
  } catch {
    res.status(502).json({ error: "network" });
  }
}
