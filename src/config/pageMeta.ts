// === MARKER: PAGEMETA-BASIS ===
// Zentrale Seitentitel. Der Zusatz " – Praxis Dr. Chadli" wird automatisch angehängt.

export const SITE_NAME = "Praxis Dr. Chadli";

export const DEFAULT_TITLE =
  "Praxis Dr. Chadli – Diabetologie & Hausarzt in Frankfurt am Main";

// === MARKER: PAGEMETA-TITEL ===
// Schlüssel = Adresse der Seite, Wert = Kurzname, wie Besucher ihn im Menü sehen
const PAGE_TITLES: Record<string, string> = {
  "/leistungen/hausaerztlich": "Hausärztliche Versorgung",
  "/leistungen/internistisch": "Internistische Leistungen",
  "/leistungen/diabetologie": "Diabetologie",
  "/leistungen/dmp": "Disease-Management-Programme (DMP)",
  "/leistungen/diabetologie/leistungsspektrum": "Unser Leistungsspektrum",
  "/leistungen/schulungen-diabetes": "Diabetes-Schulungen",
  "/leistungen/schulungen-hypertonie": "Bluthochdruck-Schulung",
  "/leistungen/schulungen-asthma": "Asthma-Schulung",
  "/leistungen/schulungen-herzinsuffizienz": "Herzinsuffizienz-Schulung",
  "/leistungen/vorsorge": "Vorsorgeuntersuchungen",
  "/leistungen/impfungen": "Impfungen",
  "/leistungen/psychosomatik": "Psychosomatik",
  "/leistungen/adipositas": "Adipositas-Therapie",
  "/leistungen/hypertonie": "Arterielle Hypertonie",
  "/leistungen/igel": "IGeL-Leistungen",
  "/praxis": "Über uns",
  "/vita": "Unser Team",
  "/kontakt": "Kontakt",
  "/karriere": "Karriere",
  "/karriere/bewerbung": "Bewerbung",
  "/agb": "AGB",
  "/impressum": "Impressum",
  "/datenschutz": "Datenschutz",
};

// === MARKER: PAGEMETA-FUNKTION ===
export function getPageTitle(pathname: string): string {
  // Schrägstrich am Ende ignorieren ("/kontakt/" = "/kontakt")
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") return DEFAULT_TITLE;

  const name = PAGE_TITLES[path];
  return name
    ? `${name} – ${SITE_NAME}`
    : `Seite nicht gefunden – ${SITE_NAME}`;
}
