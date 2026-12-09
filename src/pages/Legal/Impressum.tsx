import { NavLink } from "react-router-dom";
import { FileText, ChevronRight } from "lucide-react";
import "./Legal.css";

export default function Impressum() {
  return (
    <>
      {/* Hero */}
      <section className="legal-hero">
        <div className="legal-hero__overlay" />
        <div className="legal-hero__deco">
          <div className="legal-hero__deco-circle legal-hero__deco-circle--1" />
        </div>
        <div className="legal-hero__content">
          <div className="legal-hero__breadcrumb">
            <NavLink to="/">Startseite</NavLink>
            <ChevronRight size={14} />
            <span>Impressum</span>
          </div>
          <h1 className="legal-hero__title">
            <FileText
              size={22}
              style={{
                display: "inline",
                marginRight: "10px",
                verticalAlign: "middle",
              }}
            />
            Impressum
          </h1>
        </div>
      </section>

      {/* Main */}
      <section className="legal-main">
        <div className="container">
          <div className="legal-content">
            {/* Angaben gemäß § 5 DDG */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)
              </h2>
              <p className="legal-section__text">
                <strong>Praxis Chadli</strong>
                <br />
                Internistische und diabetologische Schwerpunktpraxis
              </p>
              <p className="legal-section__text">
                Faycal Mahmoud Chadli
                <br />
                Facharzt für Innere Medizin
                <br />
                Diabetologe
              </p>
              <p className="legal-section__text">
                Alt-Fechenheim 76
                <br />
                60386 Frankfurt am Main
                <br />
                Deutschland
              </p>
            </div>

            {/* Kontakt */}
            <div className="legal-section">
              <h2 className="legal-section__title">Kontakt</h2>
              <p className="legal-section__text">
                Telefon: <a href="tel:+4969412430">069 41 24 30</a>
                <br />
                Telefax: 069 9413 9218
                <br />
                E-Mail:{" "}
                <a href="mailto:kontakt@praxis-chadli.de">
                  kontakt@praxis-chadli.de
                </a>
                <br />
                Website:{" "}
                <a
                  href="https://www.praxis-chadli.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.praxis-chadli.de
                </a>
              </p>
            </div>

            {/* Berufsbezeichnung */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Gesetzliche Berufsbezeichnung
              </h2>
              <p className="legal-section__text">
                Arzt, Facharzt für Innere Medizin
              </p>
              <p className="legal-section__text">
                Die Approbation sowie die Facharztbezeichnung wurden in der
                Bundesrepublik Deutschland verliehen.
              </p>
            </div>

            {/* Ärztekammer */}
            <div className="legal-section">
              <h2 className="legal-section__title">Zuständige Ärztekammer</h2>
              <p className="legal-section__text">
                Landesärztekammer Hessen
                <br />
                Hanauer Landstraße 152
                <br />
                60314 Frankfurt am Main
              </p>
              <p className="legal-section__text">
                Telefon: 069 97672-0
                <br />
                E-Mail: <a href="mailto:info@laekh.de">info@laekh.de</a>
                <br />
                Website:{" "}
                <a
                  href="https://www.laekh.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.laekh.de
                </a>
              </p>
            </div>

            {/* Aufsichtsbehörde */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Zuständige Aufsichtsbehörde
              </h2>
              <p className="legal-section__text">
                Kassenärztliche Vereinigung Hessen (KVH)
                <br />
                Europa-Allee 90
                <br />
                60486 Frankfurt am Main
              </p>
              <p className="legal-section__text">
                Telefon: 069 24741-7777
                <br />
                Website:{" "}
                <a
                  href="https://www.kvhessen.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.kvhessen.de
                </a>
              </p>
            </div>

            {/* Berufsrechtliche Regelungen */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Berufsrechtliche Regelungen
              </h2>
              <ul className="legal-section__list">
                <li>Berufsordnung für die Ärztinnen und Ärzte in Hessen</li>
                <li>
                  Hessisches Heilberufsgesetz (Heilberufsgesetz – HeilberG)
                </li>
                <li>Bundesärzteordnung (BÄO)</li>
              </ul>
              <p className="legal-section__text">
                Die berufsrechtlichen Regelungen sind unter folgenden
                Internetadressen einsehbar:
                <br />
                <a
                  href="https://www.laekh.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.laekh.de
                </a>
                <br />
                <a
                  href="https://www.gesetze-im-internet.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.gesetze-im-internet.de
                </a>
              </p>
            </div>

            {/* Berufshaftpflicht */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Angaben zur Berufshaftpflichtversicherung
              </h2>
              <p className="legal-section__text">
                HDI Versicherung AG
                <br />
                HDI-Platz 1
                <br />
                30659 Hannover
                <br />
                Deutschland
              </p>
              <p className="legal-section__text">
                Website:{" "}
                <a
                  href="https://www.hdi.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.hdi.de
                </a>
              </p>
              <p className="legal-section__text">
                Räumlicher Geltungsbereich der Versicherung: Deutschland
              </p>
            </div>

            {/* Verantwortlich für den Inhalt */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV
              </h2>
              <p className="legal-section__text">
                Fayçal Mahmoud Chadli
                <br />
                Alt-Fechenheim 76
                <br />
                60386 Frankfurt am Main
              </p>
            </div>

            {/* Haftung für Inhalte */}
            <div className="legal-section">
              <h2 className="legal-section__title">Haftung für Inhalte</h2>
              <p className="legal-section__text">
                Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt
                erstellt. Die bereitgestellten medizinischen Informationen
                dienen der allgemeinen Information und ersetzen keine
                individuelle ärztliche Beratung, Diagnostik oder Behandlung.
              </p>
            </div>

            {/* Haftung für externe Links */}
            <div className="legal-section">
              <h2 className="legal-section__title">
                Haftung für externe Links
              </h2>
              <p className="legal-section__text">
                Unsere Website enthält gegebenenfalls Links zu externen Websites
                Dritter. Auf deren Inhalte haben wir keinen Einfluss. Für die
                Inhalte der verlinkten Seiten sind die jeweiligen Anbieter oder
                Betreiber verantwortlich.
              </p>
            </div>

            {/* Urheberrecht */}
            <div className="legal-section">
              <h2 className="legal-section__title">Urheberrecht</h2>
              <p className="legal-section__text">
                Die auf dieser Website veröffentlichten Inhalte, Texte, Bilder
                und Grafiken unterliegen dem deutschen Urheberrecht. Eine
                Vervielfältigung, Bearbeitung oder Verwendung außerhalb der
                gesetzlichen Bestimmungen bedarf der Zustimmung des jeweiligen
                Rechteinhabers.
              </p>
            </div>
          </div>
          {/* Legal Nav */}
          <div className="legal-nav">
            <NavLink to="/impressum" className="active">
              Impressum
            </NavLink>
            <NavLink to="/datenschutz">Datenschutz</NavLink>
            <NavLink to="/agb">AGB</NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
