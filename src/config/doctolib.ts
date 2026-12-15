// Doctolib-Terminbuchung
// TODO: Vollständige Profil-URL der Praxis eintragen
const DOCTOLIB_PROFILE_URL =
  "https://www.doctolib.de/diabetologie/frankfurt-am-main/faycal-mahmoud-chadli";

const UTM =
  "utm_campaign=website-button&utm_source=online-booking&utm_medium=referral";

export const DOCTOLIB_URL = `${DOCTOLIB_PROFILE_URL}${
  DOCTOLIB_PROFILE_URL.includes("?") ? "&" : "?"
}${UTM}`;
