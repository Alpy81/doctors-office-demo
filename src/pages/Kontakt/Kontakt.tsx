import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ChevronRight,
  Printer,
} from "lucide-react";
import "./Kontakt.css";

const hours = [
  { day: "Montag", time: "09:00 – 15:00 Uhr" },
  { day: "Dienstag", time: "09:00 – 15:00 Uhr" },
  // Hinweis Mittwochs-Nachmittag (optionales Feld "note")
  {
    day: "Mittwoch",
    time: "08:00 – 12:00 Uhr",
    note: "Nachmittags nach Vereinbarung",
  },
  { day: "Donnerstag", time: "09:00 – 15:00 Uhr" },
  { day: "Freitag", time: "08:00 – 12:00 Uhr" },
  { day: "Samstag", time: null },
  { day: "Sonntag", time: null },
];

export default function Kontakt() {
  const [formData, setFormData] = useState({
    vorname: "",
    nachname: "",
    email: "",
    telefon: "",
    anliegen: "",
    nachricht: "",
    website: "", // Honeypot
  });

  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);

  // Google Maps wird erst nach Klick geladen (Datenschutz)
  const [mapLoaded, setMapLoaded] = useState(false);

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

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Absenden: Prüfung, Versand an /api/kontakt, dann Danke-Karte
  // KONTAKT-SUBMIT-HANDLER: Event-Typ jetzt FormEvent (vorher: MouseEvent)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if (
      !formData.vorname.trim() ||
      !formData.nachname.trim() ||
      !emailOk ||
      !formData.nachricht.trim()
    ) {
      setError("Bitte füllen Sie alle Pflichtfelder (*) korrekt aus.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, consent }),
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
      <section className="kontakt-hero">
        <div className="kontakt-hero__overlay" />
        <div className="kontakt-hero__deco">
          <div className="kontakt-hero__deco-circle kontakt-hero__deco-circle--1" />
          <div className="kontakt-hero__deco-circle kontakt-hero__deco-circle--2" />
        </div>
        <div className="kontakt-hero__content">
          <div className="kontakt-hero__breadcrumb">
            <NavLink to="/">Startseite</NavLink>
            <ChevronRight size={14} />
            <span>Kontakt</span>
          </div>
          <div className="kontakt-hero__tag">
            <Phone size={14} />
            Wir sind für Sie da
          </div>
          <h1 className="kontakt-hero__title">
            Kontakt und Terminvereinbarung
          </h1>
          <p className="kontakt-hero__subtitle">
            Sie haben Fragen oder möchten einen Termin vereinbaren? Schreiben
            Sie uns oder rufen Sie uns an — wir melden uns schnellstmöglich bei
            Ihnen.
          </p>
        </div>
      </section>

      {/* Main */}
      <section
        className={`kontakt-main${submitted ? " kontakt-main--thanks" : ""}`}
      >
        <div className="container">
          <div
            className={`kontakt-main__inner${submitted ? " kontakt-main__inner--thanks" : ""}`}
          >
            {/* Formular */}
            <div>
              {!submitted && (
                <h2 className="kontakt-form__title">Nachricht senden</h2>
              )}
              {submitted ? (
                <div
                  className="kontakt-form kontakt-form--thanks"
                  ref={thanksRef}
                >
                  <div className="kontakt-thanks__icon">✓</div>
                  <h3 className="kontakt-thanks__title">
                    Vielen Dank{" "}
                    <span className="kontakt-thanks__nowrap">
                      für Ihre Nachricht!
                    </span>
                  </h3>
                  <p className="kontakt-thanks__text">
                    Wir haben Ihre Anfrage erhalten und melden uns{" "}
                    <br className="kontakt-thanks__break-wide" />
                    <span className="kontakt-thanks__nowrap">
                      so schnell wie möglich{" "}
                      <br className="kontakt-thanks__break-sp" />
                      bei Ihnen.
                    </span>
                  </p>
                  <NavLink to="/" className="kontakt-thanks__link">
                    ← Zurück zur Startseite
                  </NavLink>
                </div>
              ) : (
                <form
                  className="kontakt-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="kontakt-form__row">
                    <div className="kontakt-form__group">
                      <label
                        className="kontakt-form__label"
                        htmlFor="kontakt-vorname"
                      >
                        Vorname *
                      </label>
                      <input
                        id="kontakt-vorname"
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
                        htmlFor="kontakt-nachname"
                      >
                        Nachname *
                      </label>
                      <input
                        id="kontakt-nachname"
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
                        htmlFor="kontakt-email"
                      >
                        E-Mail *
                      </label>
                      <input
                        id="kontakt-email"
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
                        htmlFor="kontakt-telefon"
                      >
                        Telefon
                      </label>
                      <input
                        id="kontakt-telefon"
                        className="kontakt-form__input"
                        type="tel"
                        name="telefon"
                        autoComplete="tel"
                        value={formData.telefon}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="kontakt-form__group">
                    <label
                      className="kontakt-form__label"
                      htmlFor="kontakt-anliegen"
                    >
                      Ihr Anliegen
                    </label>
                    <select
                      id="kontakt-anliegen"
                      className="kontakt-form__select"
                      name="anliegen"
                      value={formData.anliegen}
                      onChange={handleChange}
                    >
                      <option value="">Bitte wählen...</option>
                      <option value="diabetologie">Diabetologie</option>
                      <option value="adipositas">Adipositas</option>
                      <option value="schulungen">Schulungen</option>
                    </select>
                  </div>

                  <div className="kontakt-form__group">
                    <label
                      className="kontakt-form__label"
                      htmlFor="kontakt-nachricht"
                    >
                      Ihre Nachricht *
                    </label>
                    <textarea
                      id="kontakt-nachricht"
                      className="kontakt-form__textarea"
                      name="nachricht"
                      aria-required="true"
                      placeholder="Wie können wir Ihnen helfen?"
                      value={formData.nachricht}
                      onChange={handleChange}
                    />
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
                      zur Kenntnis genommen und willige in die Verarbeitung
                      meiner Angaben zur Bearbeitung meiner Anfrage ein.&nbsp;*
                    </span>
                  </label>

                  <p className="kontakt-form__note">
                    <span>*</span>
                    <span>
                      Pflichtfelder. Bitte senden Sie uns über dieses Formular
                      keine Befunde oder sensiblen Gesundheitsdaten.
                    </span>
                  </p>

                  {/* Fehlermeldung */}
                  {error && (
                    <p className="kontakt-form__error" role="alert">
                      {error}
                    </p>
                  )}

                  {/* Absenden-Button (KONTAKT-SUBMIT-BUTTON: type="submit", kein onClick mehr) */}
                  <button
                    type="submit"
                    className="kontakt-form__submit"
                    disabled={!consent || sending}
                  >
                    <Send size={17} />
                    {sending ? "Wird gesendet…" : "Nachricht absenden"}
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            {!submitted && (
              <aside className="kontakt-sidebar">
                {/* Kontaktdaten */}
                <div className="kontakt-sidebar__card">
                  <h3 className="kontakt-sidebar__title">Kontaktdaten</h3>
                  <div className="kontakt-sidebar__items">
                    <div className="kontakt-sidebar__item">
                      <div className="kontakt-sidebar__icon">
                        <Phone size={18} />
                      </div>
                      <div className="kontakt-sidebar__item-body">
                        <span className="kontakt-sidebar__item-label">
                          Telefon
                        </span>
                        <a
                          href="tel:+4969412430"
                          className="kontakt-sidebar__item-value"
                        >
                          +49 (69) 41 24 30
                        </a>
                      </div>
                    </div>

                    <div className="kontakt-sidebar__item">
                      <div className="kontakt-sidebar__icon">
                        <Printer size={18} />
                      </div>
                      <div className="kontakt-sidebar__item-body">
                        <span className="kontakt-sidebar__item-label">Fax</span>
                        <span className="kontakt-sidebar__item-value">
                          +49 (69) 941 392 18
                        </span>
                      </div>
                    </div>

                    <div className="kontakt-sidebar__item">
                      <div className="kontakt-sidebar__icon">
                        <Mail size={18} />
                      </div>
                      <div className="kontakt-sidebar__item-body">
                        <span className="kontakt-sidebar__item-label">
                          E-Mail
                        </span>
                        <a
                          href="mailto:kontakt@praxis-chadli.de"
                          className="kontakt-sidebar__item-value"
                        >
                          kontakt@praxis-chadli.de
                        </a>
                      </div>
                    </div>

                    <div className="kontakt-sidebar__item">
                      <div className="kontakt-sidebar__icon">
                        <MapPin size={18} />
                      </div>
                      <div className="kontakt-sidebar__item-body">
                        <span className="kontakt-sidebar__item-label">
                          Adresse
                        </span>
                        <span className="kontakt-sidebar__item-value">
                          Praxis Chadli
                          <br />
                          1. Obergeschoss
                          <br />
                          Alt-Fechenheim 76
                          <br />
                          60386 Frankfurt am Main
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sprechzeiten */}
                <div className="kontakt-sidebar__card">
                  <h3 className="kontakt-sidebar__title">
                    <Clock
                      size={18}
                      style={{
                        display: "inline",
                        marginRight: "8px",
                        color: "var(--color-secondary)",
                      }}
                    />
                    Sprechzeiten
                  </h3>
                  <div className="kontakt-sidebar__hours">
                    {hours.map((h) => (
                      <div className="kontakt-sidebar__hour-row" key={h.day}>
                        <span className="kontakt-sidebar__hour-day">
                          {h.day}
                        </span>
                        {h.time ? (
                          <span className="kontakt-sidebar__hour-time">
                            {h.time}
                            {/* Hinweis Mittwochs-Nachmittag */}
                            {h.note && (
                              <span className="kontakt-sidebar__hour-note">
                                {h.note}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="kontakt-sidebar__hour-closed">
                            Geschlossen
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            )}
          </div>

          {/* Google Maps (Zwei-Klick-Lösung) */}
          {!submitted && (
            <div
              className={`kontakt-map${mapLoaded ? "" : " kontakt-map--placeholder"}`}
            >
              {mapLoaded ? (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2557.947261984577!2d8.766419213180878!3d50.12470881064419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bd0e23906467f1%3A0xc660eb4b8319a7b6!2sAlt-Fechenheim%2076%2C%2060386%20Frankfurt%20am%20Main!5e0!3m2!1sde!2sde!4v1776809355850!5m2!1sde!2sde"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Praxis Chadli — Alt-Fechenheim 76, Frankfurt am Main"
                />
              ) : (
                <div className="kontakt-map__consent">
                  <div className="kontakt-map__icon">
                    <MapPin size={26} />
                  </div>
                  <h3 className="kontakt-map__title">So finden Sie uns</h3>
                  <p className="kontakt-map__text">
                    Mit dem Laden der Karte werden Daten (z. B. Ihre IP-Adresse)
                    an Google übermittelt. Weitere Informationen finden Sie in
                    unserer{" "}
                    <NavLink
                      to="/datenschutz"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Datenschutzerklärung
                    </NavLink>
                    .
                  </p>
                  <div className="kontakt-map__actions">
                    <button
                      type="button"
                      className="kontakt-map__btn"
                      onClick={() => setMapLoaded(true)}
                    >
                      Karte laden
                    </button>
                    <a
                      className="kontakt-map__link"
                      href="https://www.google.com/maps/search/?api=1&query=Alt-Fechenheim+76+60386+Frankfurt+am+Main"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      In Google Maps öffnen
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
