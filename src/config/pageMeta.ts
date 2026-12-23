// === MARKER: PAGEMETA-BASIS ===
// Zentrale Seitentitel und Beschreibungen.
// Der Zusatz " – Praxis Chadli" wird beim Titel automatisch angehängt.

export const SITE_NAME = "Praxis Chadli";

export const DEFAULT_TITLE =
  "Praxis Chadli – Diabetologie & Hausarzt in Frankfurt am Main";

export const DEFAULT_DESCRIPTION =
  "Praxis Chadli in Frankfurt am Main: hausärztlich-internistische und diabetologische Schwerpunktpraxis mit Diabetes-Schulungen, Vorsorge und Impfungen.";

// === MARKER: PAGEMETA-SEITEN ===
// Schlüssel = Adresse der Seite
// title = Kurzname, wie Besucher ihn im Menü sehen
// description = Text für Suchmaschinen (ca. 120–155 Zeichen)
const PAGES: Record<string, { title: string; description: string }> = {
  "/leistungen/hausaerztlich": {
    title: "Hausärztliche Versorgung",
    description:
      "Hausärztliche Versorgung in Frankfurt am Main: Behandlung akuter und chronischer Erkrankungen, Vorsorge und Impfungen in der Praxis Chadli.",
  },
  "/leistungen/internistisch": {
    title: "Internistische Leistungen",
    description:
      "Internistische Diagnostik und Behandlung in der Praxis Chadli in Frankfurt am Main: moderne Untersuchungsverfahren und persönliche Betreuung.",
  },
  "/leistungen/diabetologie": {
    title: "Diabetologie",
    description:
      "Diabetologische Schwerpunktpraxis in Frankfurt am Main: Betreuung bei Diabetes, strukturierte Schulungen und Disease-Management-Programme.",
  },
  "/leistungen/dmp": {
    title: "Disease-Management-Programme (DMP)",
    description:
      "Disease-Management-Programme (DMP) in der Praxis Chadli in Frankfurt am Main: strukturierte, leitliniengerechte Langzeitbetreuung.",
  },
  "/leistungen/diabetologie/leistungsspektrum": {
    title: "Unser Leistungsspektrum",
    description:
      "Das Leistungsspektrum der diabetologischen Schwerpunktpraxis Chadli in Frankfurt am Main im Überblick.",
  },
  "/leistungen/schulungen-diabetes": {
    title: "Diabetes-Schulungen",
    description:
      "Diabetes-Schulungen in Frankfurt am Main: strukturierte Gruppenschulungen der Praxis Chadli, als Kassenleistung.",
  },
  "/leistungen/schulungen-hypertonie": {
    title: "Bluthochdruck-Schulung",
    description:
      "Schulung bei Bluthochdruck in der Praxis Chadli in Frankfurt am Main: Wissen für den Umgang mit der Erkrankung im Alltag.",
  },
  "/leistungen/schulungen-asthma": {
    title: "Asthma-Schulung",
    description:
      "Asthma-Schulung in der Praxis Chadli in Frankfurt am Main: Wissen für den Umgang mit der Erkrankung im Alltag.",
  },
  "/leistungen/schulungen-herzinsuffizienz": {
    title: "Herzinsuffizienz-Schulung",
    description:
      "Schulung bei Herzinsuffizienz in der Praxis Chadli in Frankfurt am Main: Wissen für den Umgang mit der Erkrankung im Alltag.",
  },
  "/leistungen/vorsorge": {
    title: "Vorsorgeuntersuchungen",
    description:
      "Vorsorgeuntersuchungen in der Praxis Chadli in Frankfurt am Main: Früherkennung und Beratung beim Hausarzt.",
  },
  "/leistungen/impfungen": {
    title: "Impfungen",
    description:
      "Impfungen in der Praxis Chadli in Frankfurt am Main: Beratung und Schutzimpfungen beim Hausarzt.",
  },
  "/leistungen/psychosomatik": {
    title: "Psychosomatik",
    description:
      "Psychosomatik in der Praxis Chadli in Frankfurt am Main: Betreuung bei Beschwerden, bei denen Körper und Seele zusammenspielen.",
  },
  "/leistungen/adipositas": {
    title: "Adipositas-Therapie",
    description:
      "Adipositas-Therapie in Frankfurt am Main: Betreuung bei Übergewicht und Adipositas in der Praxis Chadli.",
  },
  "/leistungen/hypertonie": {
    title: "Arterielle Hypertonie",
    description:
      "Behandlung der arteriellen Hypertonie (Bluthochdruck) in der Praxis Chadli in Frankfurt am Main.",
  },
  "/leistungen/igel": {
    title: "IGeL-Leistungen",
    description:
      "Individuelle Gesundheitsleistungen (IGeL) in der Praxis Chadli in Frankfurt am Main: Informationen zu Leistungen, die Sie selbst tragen.",
  },
  "/praxis": {
    title: "Über uns",
    description:
      "Lernen Sie die Praxis Chadli in Frankfurt am Main kennen: unsere Philosophie, unsere Räume und unser Team.",
  },
  "/vita": {
    title: "Unser Team",
    description:
      "Das Team der Praxis Chadli in Frankfurt am Main: Ärzte, Diabetesberaterinnen und Medizinische Fachangestellte stellen sich vor.",
  },
  "/kontakt": {
    title: "Kontakt",
    description:
      "Kontakt zur Praxis Chadli in Frankfurt am Main: Adresse, Telefon, Sprechzeiten und Kontaktformular.",
  },
  "/karriere": {
    title: "Karriere",
    description:
      "Karriere in der Praxis Chadli in Frankfurt am Main: aktuelle Stellenangebote und Informationen zur Bewerbung.",
  },
  "/karriere/bewerbung": {
    title: "Bewerbung",
    description:
      "Online bewerben bei der Praxis Chadli in Frankfurt am Main: Formular für Anschreiben und Unterlagen.",
  },
  "/agb": {
    title: "AGB",
    description:
      "Allgemeine Geschäftsbedingungen der Praxis Chadli in Frankfurt am Main.",
  },
  "/impressum": {
    title: "Impressum",
    description: "Impressum der Praxis Chadli in Frankfurt am Main.",
  },
  "/datenschutz": {
    title: "Datenschutz",
    description: "Datenschutzerklärung der Praxis Chadli in Frankfurt am Main.",
  },
};

// === MARKER: PAGEMETA-FUNKTION ===
export function getPageMeta(pathname: string): {
  title: string;
  description: string;
} {
  // Schrägstrich am Ende ignorieren ("/kontakt/" = "/kontakt")
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
  }

  const page = PAGES[path];
  if (page) {
    return {
      title: `${page.title} – ${SITE_NAME}`,
      description: page.description,
    };
  }

  // Unbekannte Adresse (404-Seite)
  return {
    title: `Seite nicht gefunden – ${SITE_NAME}`,
    description:
      "Diese Seite wurde nicht gefunden. Zur Startseite der Praxis Chadli in Frankfurt am Main.",
  };
}
