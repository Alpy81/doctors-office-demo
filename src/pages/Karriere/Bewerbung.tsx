import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { upload } from "@vercel/blob/client";
import { Send, ChevronRight, FileText } from "lucide-react";
import "../Kontakt/Kontakt.css";
import "./Karriere.css";

// ── Grenzen und erlaubte Dateitypen für den Upload ──
const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024; // 10 MB insgesamt

const FILE_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

// Dateityp anhand der Endung bestimmen (manche Browser melden bei .doc keinen Typ)
const getFileType = (name: string) =>
  FILE_TYPES[name.split(".").pop()?.toLowerCase() ?? ""];

export default function Bewerbung() {
  const [submitted, setSubmitted] = useState(false);
  // BEWERBUNG-STATE-DATEIEN: Liste der gewählten Dateien (vorher: FileList | null)
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [consent, setConsent] = useState(false);

  // Versand-Status
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const thanksRef = useRef<HTMLDivElement>(null);

  // Nach dem Absenden zur Danke-Karte scrollen
  useEffect(() => {
    if (submitted) {
      thanksRef.current?.scrollIntoView({ block: "start" });
    }
  }, [submitted]);

  const [formData, setFormData] = useState({
    vorname: "",
    nachname: "",
    email: "",
    telefon: "",
    position: "",
    eintrittstermin: "",
    nachricht: "",
    website: "", // Honeypot
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // BEWERBUNG-DATEIEN-HINZUFUEGEN: Sofort-Prüfung beim Auswählen/Ablegen, Dateien werden ergänzt
  const addFiles = (incoming: File[]) => {
    let message = "";
    const next = [...files];

    for (const file of incoming) {
      if (!getFileType(file.name)) {
        message = "Erlaubt sind nur PDF-, DOC- und DOCX-Dateien.";
        continue;
      }
      // Gleiche Datei nicht doppelt aufnehmen
      if (next.some((f) => f.name === file.name && f.size === file.size)) {
        continue;
      }
      if (next.length >= MAX_FILES) {
        message = "Bitte laden Sie höchstens 3 Dateien hoch.";
        continue;
      }
      const total = next.reduce((sum, f) => sum + f.size, 0) + file.size;
      if (total > MAX_TOTAL_BYTES) {
        message = "Die Dateien dürfen zusammen höchstens 10 MB groß sein.";
        continue;
      }
      next.push(file);
    }

    setFiles(next);
    setFileError(message);
  };

  // BEWERBUNG-DATEI-ENTFERNEN: einzelne Datei aus der Liste nehmen
  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
    setFileError("");
  };

  // Absenden: Prüfung, Datei-Upload, Versand an /api/bewerbung, dann Danke-Karte
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if (
      !formData.vorname.trim() ||
      !formData.nachname.trim() ||
      !emailOk ||
      !formData.position ||
      !formData.nachricht.trim()
    ) {
      setError("Bitte füllen Sie alle Pflichtfelder (*) korrekt aus.");
      return;
    }

    // BEWERBUNG-SUBMIT-DATEIEN: files ist jetzt schon eine Liste (vorher: Array.from(files))
    const selected = files;
    if (selected.length > MAX_FILES) {
      setError("Bitte laden Sie höchstens 3 Dateien hoch.");
      return;
    }
    if (selected.some((f) => !getFileType(f.name))) {
      setError("Erlaubt sind nur PDF-, DOC- und DOCX-Dateien.");
      return;
    }
    if (selected.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) {
      setError("Die Dateien dürfen zusammen höchstens 10 MB groß sein.");
      return;
    }

    setSending(true);
    try {
      // 1. Dateien direkt in den privaten Zwischenspeicher hochladen
      const uploads: { pathname: string; name: string }[] = [];
      for (const file of selected) {
        const blob = await upload(`bewerbungen/${file.name}`, file, {
          access: "private",
          handleUploadUrl: "/api/upload",
          contentType: getFileType(file.name),
        });
        uploads.push({ pathname: blob.pathname, name: file.name });
      }

      // 2. Bewerbung mit den Datei-Verweisen an den Server senden
      const res = await fetch("/api/bewerbung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, consent, uploads }),
      });
      if (!res.ok) throw new Error("Versand fehlgeschlagen");
      setSubmitted(true);
    } catch {
      setError(
        "Leider hat der Versand nicht geklappt. Bitte versuchen Sie es erneut oder rufen Sie uns an.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="karriere-hero">
        <div className="karriere-hero__overlay" />
        <div className="karriere-hero__deco">
          <div className="karriere-hero__deco-circle karriere-hero__deco-circle--1" />
          <div className="karriere-hero__deco-circle karriere-hero__deco-circle--2" />
        </div>
        <div className="karriere-hero__content">
          <div className="karriere-hero__breadcrumb">
            <NavLink to="/">Startseite</NavLink>
            <ChevronRight size={14} />
            <NavLink to="/karriere">Karriere</NavLink>
            <ChevronRight size={14} />
            <span>Bewerbung</span>
          </div>
          <div className="karriere-hero__tag">
            <FileText size={14} />
            Online-Bewerbung
          </div>
          <h1 className="karriere-hero__title">Ihre Bewerbung</h1>
          <p className="karriere-hero__subtitle">
            Füllen Sie das Formular aus und laden Sie Ihre Unterlagen hoch — wir
            melden uns so schnell wie möglich bei Ihnen.
          </p>
        </div>
      </section>

      {/* Formular */}
      <section
        className={`bewerbung-main${submitted ? " bewerbung-main--thanks" : ""}`}
      >
        <div className="container">
          {submitted ? (
            <div className="bewerbung-thanks" ref={thanksRef}>
              <div className="bewerbung-thanks__icon">✓</div>
              <h3 className="bewerbung-thanks__title">
                Vielen Dank{" "}
                <span className="bewerbung-thanks__nowrap">
                  für Ihre Bewerbung!
                </span>
              </h3>
              <p className="bewerbung-thanks__text">
                Wir haben Ihre Unterlagen erhalten und melden uns{" "}
                <span className="bewerbung-thanks__nowrap">
                  so schnell wie möglich{" "}
                  <br className="bewerbung-thanks__break" />
                  bei Ihnen.
                </span>
              </p>
              <NavLink to="/karriere" className="bewerbung-thanks__link">
                ← Zurück zur Karriereseite
              </NavLink>
            </div>
          ) : (
            <form
              className="kontakt-form bewerbung-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="kontakt-form__row">
                <div className="kontakt-form__group">
                  <label
                    className="kontakt-form__label"
                    htmlFor="bewerbung-vorname"
                  >
                    Vorname *
                  </label>
                  <input
                    id="bewerbung-vorname"
                    className="kontakt-form__input"
                    type="text"
                    name="vorname"
                    autoComplete="given-name"
                    aria-required="true"
                    value={formData.vorname}
                    onChange={handleChange}
                  />
                </div>
                <div className="kontakt-form__group">
                  <label
                    className="kontakt-form__label"
                    htmlFor="bewerbung-nachname"
                  >
                    Nachname *
                  </label>
                  <input
                    id="bewerbung-nachname"
                    className="kontakt-form__input"
                    type="text"
                    name="nachname"
                    autoComplete="family-name"
                    aria-required="true"
                    value={formData.nachname}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="kontakt-form__row">
                <div className="kontakt-form__group">
                  <label
                    className="kontakt-form__label"
                    htmlFor="bewerbung-email"
                  >
                    E-Mail *
                  </label>
                  <input
                    id="bewerbung-email"
                    className="kontakt-form__input"
                    type="email"
                    name="email"
                    autoComplete="email"
                    aria-required="true"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="kontakt-form__group">
                  <label
                    className="kontakt-form__label"
                    htmlFor="bewerbung-telefon"
                  >
                    Telefon
                  </label>
                  <input
                    id="bewerbung-telefon"
                    className="kontakt-form__input"
                    type="tel"
                    name="telefon"
                    autoComplete="tel"
                    value={formData.telefon}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="kontakt-form__row">
                <div className="kontakt-form__group">
                  <label
                    className="kontakt-form__label"
                    htmlFor="bewerbung-position"
                  >
                    Ich bewerbe mich als *
                  </label>
                  <select
                    id="bewerbung-position"
                    className="kontakt-form__select"
                    name="position"
                    aria-required="true"
                    value={formData.position}
                    onChange={handleChange}
                  >
                    <option value="">Bitte wählen...</option>
                    <option value="arzt-weiterbildung">
                      Arzt/Ärztin in Weiterbildung (Innere Medizin)
                    </option>
                    <option value="mfa">
                      Medizinische Fachangestellte (MFA)
                    </option>
                    <option value="azubi-mfa">
                      Auszubildende/r zur/zum MFA
                    </option>
                    <option value="napa">
                      Nichtärztliche/r Praxisassistent/-in (NäPA)
                    </option>
                    <option value="diabetesberater">
                      Diabetesberater/-in DDG
                    </option>
                    <option value="diabetesassistent">
                      Diabetesassistent/-in DDG
                    </option>
                    <option value="sonstiges">Sonstiges</option>
                  </select>
                </div>
                <div className="kontakt-form__group">
                  <label
                    className="kontakt-form__label"
                    htmlFor="bewerbung-eintrittstermin"
                  >
                    Gewünschter Eintrittstermin
                  </label>
                  <input
                    id="bewerbung-eintrittstermin"
                    className="kontakt-form__input"
                    type="text"
                    name="eintrittstermin"
                    value={formData.eintrittstermin}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="kontakt-form__group">
                <label
                  className="kontakt-form__label"
                  htmlFor="bewerbung-nachricht"
                >
                  Anschreiben / Nachricht *
                </label>
                <textarea
                  id="bewerbung-nachricht"
                  className="kontakt-form__textarea"
                  name="nachricht"
                  aria-required="true"
                  placeholder="Erzählen Sie uns etwas über sich..."
                  value={formData.nachricht}
                  onChange={handleChange}
                />
              </div>

              {/* Upload-Zone */}
              <div className="kontakt-form__group">
                <label className="kontakt-form__label">
                  Unterlagen hochladen
                </label>
                <div
                  className={`bewerbung-upload${dragOver ? " bewerbung-upload--active" : ""}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      document.getElementById("file-upload")?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    // BEWERBUNG-DROP: Dateien prüfen und ergänzen (vorher: setFiles(e.dataTransfer.files))
                    addFiles(Array.from(e.dataTransfer.files));
                    setDragOver(false);
                  }}
                  onClick={() =>
                    document.getElementById("file-upload")?.click()
                  }
                >
                  {/* BEWERBUNG-FILE-INPUT: Auswahl prüfen und ergänzen, danach Feld leeren */}
                  <input
                    id="file-upload"
                    className="bewerbung-upload__input"
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      addFiles(Array.from(e.target.files ?? []));
                      e.target.value = "";
                    }}
                  />
                  <div className="bewerbung-upload__icon">📎</div>
                  <p className="bewerbung-upload__title">
                    Dateien hier ablegen oder klicken zum Auswählen
                  </p>
                  <p className="bewerbung-upload__hint">
                    PDF, DOC, DOCX — max. 3 Dateien, insgesamt 10 MB
                  </p>
                  {/* BEWERBUNG-DATEILISTE: Liste mit Entfernen-Button je Datei */}
                  {files.length > 0 && (
                    <div className="bewerbung-upload__files">
                      {files.map((file, i) => (
                        <span
                          key={`${file.name}-${i}`}
                          className="bewerbung-upload__file"
                        >
                          ✓ {file.name}
                          <button
                            type="button"
                            className="bewerbung-upload__remove"
                            aria-label={`Datei entfernen: ${file.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(i);
                            }}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {/* BEWERBUNG-DATEI-FEHLER: Sofort-Meldung zur Dateiauswahl */}
                {fileError && (
                  <p className="kontakt-form__error" role="alert">
                    {fileError}
                  </p>
                )}
              </div>

              {/* Honeypot: für Menschen unsichtbar, Bots füllen es aus */}
              <div className="kontakt-form__hp" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </label>
              </div>

              {/* Einwilligung Datenschutz */}
              <label className="kontakt-form__consent">
                <input
                  className="kontakt-form__checkbox"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  Ich habe die{" "}
                  <NavLink
                    to="/datenschutz"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Datenschutzerklärung
                  </NavLink>{" "}
                  zur Kenntnis genommen und willige in die Verarbeitung meiner
                  Bewerbungsdaten zur Durchführung des Bewerbungsverfahrens
                  ein.&nbsp;*
                </span>
              </label>
              <p className="kontakt-form__note">
                * Pflichtfelder. Ihre Daten werden vertraulich behandelt und
                nicht an Dritte weitergegeben.
              </p>
              {/* Fehlermeldung */}
              {error && (
                <p className="kontakt-form__error" role="alert">
                  {error}
                </p>
              )}

              {/* Absenden-Button */}
              <button
                className="kontakt-form__submit"
                type="submit"
                disabled={!consent || sending}
              >
                <Send size={17} />
                {sending ? "Wird gesendet…" : "Bewerbung absenden"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
