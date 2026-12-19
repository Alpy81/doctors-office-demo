import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Send, ChevronRight, FileText } from "lucide-react";
import "../Kontakt/Kontakt.css";
import "./Karriere.css";

export default function Bewerbung() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [consent, setConsent] = useState(false);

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
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
            <div className="kontakt-form bewerbung-form">
              <div className="kontakt-form__row">
                <div className="kontakt-form__group">
                  <label className="kontakt-form__label">Vorname *</label>
                  <input
                    className="kontakt-form__input"
                    type="text"
                    name="vorname"
                    placeholder="Ihr Vorname"
                    value={formData.vorname}
                    onChange={handleChange}
                  />
                </div>
                <div className="kontakt-form__group">
                  <label className="kontakt-form__label">Nachname *</label>
                  <input
                    className="kontakt-form__input"
                    type="text"
                    name="nachname"
                    placeholder="Ihr Nachname"
                    value={formData.nachname}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="kontakt-form__row">
                <div className="kontakt-form__group">
                  <label className="kontakt-form__label">E-Mail *</label>
                  <input
                    className="kontakt-form__input"
                    type="email"
                    name="email"
                    placeholder="ihre@email.de"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="kontakt-form__group">
                  <label className="kontakt-form__label">Telefon</label>
                  <input
                    className="kontakt-form__input"
                    type="tel"
                    name="telefon"
                    placeholder="+49 000 000 000"
                    value={formData.telefon}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="kontakt-form__row">
                <div className="kontakt-form__group">
                  <label className="kontakt-form__label">
                    Ich bewerbe mich als *
                  </label>
                  <select
                    className="kontakt-form__select"
                    name="position"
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
                  <label className="kontakt-form__label">
                    Gewünschter Eintrittstermin
                  </label>
                  <input
                    className="kontakt-form__input"
                    type="text"
                    name="eintrittstermin"
                    placeholder="z. B. ab sofort / 01.06.2025"
                    value={formData.eintrittstermin}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="kontakt-form__group">
                <label className="kontakt-form__label">
                  Anschreiben / Nachricht *
                </label>
                <textarea
                  className="kontakt-form__textarea"
                  name="nachricht"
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
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setFiles(e.dataTransfer.files);
                    setDragOver(false);
                  }}
                  onClick={() =>
                    document.getElementById("file-upload")?.click()
                  }
                >
                  <input
                    id="file-upload"
                    className="bewerbung-upload__input"
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setFiles(e.target.files)}
                  />
                  <div className="bewerbung-upload__icon">📎</div>
                  <p className="bewerbung-upload__title">
                    Dateien hier ablegen oder klicken zum Auswählen
                  </p>
                  <p className="bewerbung-upload__hint">
                    PDF, DOC, DOCX — max. 10 MB pro Datei
                  </p>
                  {files && files.length > 0 && (
                    <div className="bewerbung-upload__files">
                      {Array.from(files).map((file, i) => (
                        <span key={i} className="bewerbung-upload__file">
                          ✓ {file.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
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
              <button
                className="kontakt-form__submit"
                onClick={handleSubmit}
                disabled={!consent}
              >
                <Send size={17} />
                Bewerbung absenden
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
