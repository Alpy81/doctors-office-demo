import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import "./Legal.css";

export default function Datenschutz() {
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
            <span>Datenschutz</span>
          </div>
          <h1 className="legal-hero__title">Datenschutzerklärung</h1>
        </div>
      </section>

      {/* Main */}
      <section className="legal-main">
        <div className="container">
          <div className="legal-content">
            <span className="legal-content__updated">Stand: Dezember 2026</span>

            <div className="legal-section">
              <h2 className="legal-section__title">1. Verantwortlicher</h2>
              <p className="legal-section__text">
                Verantwortlich für die Datenverarbeitung auf dieser Website im
                Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
              </p>
              <p className="legal-section__text">
                Praxis Chadli
                <br />
                Fayçal Mahmoud Chadli
                <br />
                Alt-Fechenheim 76
                <br />
                60386 Frankfurt am Main
                <br />
                Telefon: 069 41 24 30
                <br />
                E-Mail: kontakt@praxis-chadli.de
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">
                2. Allgemeines zur Datenverarbeitung
              </h2>
              <p className="legal-section__text">
                Wir verarbeiten personenbezogene Daten unserer Nutzerinnen und
                Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer
                funktionsfähigen Website sowie unserer Inhalte und Leistungen
                erforderlich ist. Die Verarbeitung erfolgt regelmäßig nur mit
                Einwilligung der Nutzerin bzw. des Nutzers, soweit nicht eine
                gesetzliche Erlaubnis die Verarbeitung gestattet.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">
                3. Hosting und Server-Logfiles
              </h2>
              <p className="legal-section__text">
                Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133,
                Covina, CA 91723, USA („Vercel“) gehostet. Beim Aufruf der
                Website werden durch den Hosting-Anbieter automatisch
                Informationen in Server-Logfiles gespeichert, die Ihr Browser
                übermittelt. Dies umfasst insbesondere: Browsertyp und -version,
                verwendetes Betriebssystem, Referrer-URL, Hostname des
                zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse.
                Eine Zusammenführung dieser Daten mit anderen Datenquellen
                erfolgt nicht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
                (berechtigtes Interesse an der technisch fehlerfreien
                Darstellung und der Sicherheit der Website).
              </p>
              <p className="legal-section__text">
                Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung nach
                Art. 28 DSGVO. Vercel kann Daten auch in den USA verarbeiten.
                Näheres dazu finden Sie unter Ziffer 6.
              </p>
            </div>
            <div className="legal-section">
              <h2 className="legal-section__title">4. Kontaktformular</h2>
              <p className="legal-section__text">
                Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen,
                werden Ihre Angaben aus dem Formular inklusive der von Ihnen
                dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und
                für den Fall von Anschlussfragen bei uns verarbeitet. Das
                Formular übermittelt Ihre Angaben per E-Mail an unser
                Praxis-Postfach; eine Speicherung in einer Datenbank auf der
                Website erfolgt nicht. Für den Versand dieser E-Mail setzen wir
                den E-Mail-Dienstleister Resend ein (siehe Ziffer 6). Darüber
                hinaus geben wir Ihre Daten nicht ohne Ihre Einwilligung weiter.
                Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b
                DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags
                zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen
                erforderlich ist. In allen übrigen Fällen beruht die
                Verarbeitung auf unserem berechtigten Interesse an der
                effektiven Bearbeitung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO)
                bzw. auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
              </p>
              <p className="legal-section__text">
                Bitte beachten Sie: Das Kontaktformular ist nicht für die
                Übermittlung medizinischer Notfälle oder besonders sensibler
                Gesundheitsdaten geeignet. Wenn Sie im Kontaktformular
                gesundheitsbezogene Angaben machen, handelt es sich um besondere
                Kategorien personenbezogener Daten gemäß Art. 9 DSGVO, deren
                Verarbeitung nur mit Ihrer ausdrücklichen Einwilligung erfolgt.
              </p>
            </div>
            <div className="legal-section">
              <h2 className="legal-section__title">
                5. Datenverarbeitung bei Online-Bewerbungen
              </h2>
              <p className="legal-section__text">
                Bewerbungsdaten (z. B. Name, Kontaktdaten, Anschreiben,
                Lebenslauf und weitere hochgeladene Unterlagen), die Sie uns
                über unser Bewerbungsformular übermitteln, verarbeiten wir
                ausschließlich zum Zweck der Durchführung des
                Bewerbungsverfahrens. Rechtsgrundlage ist § 26 BDSG i. V. m.
                Art. 6 Abs. 1 lit. b DSGVO.
              </p>
              <p className="legal-section__text">
                Ablauf: Hochgeladene Dateien werden beim Absenden zunächst in
                einem nicht öffentlich zugänglichen Zwischenspeicher bei Vercel
                (Vercel Blob, Region Frankfurt am Main) abgelegt. Anschließend
                werden Ihre Angaben und Dateien per E-Mail über den
                Dienstleister Resend (siehe Ziffer 6) an uns versendet.
                Unmittelbar nach dem Versand werden die Dateien aus dem
                Zwischenspeicher gelöscht. Darüber hinaus bleiben Ihre
                Bewerbungsunterlagen nur in unserem E-Mail-Postfach.
              </p>
              <p className="legal-section__text">
                Ihre Daten werden spätestens sechs Monate nach Abschluss des
                Bewerbungsverfahrens gelöscht, sofern keine gesetzlichen
                Aufbewahrungspflichten entgegenstehen oder Sie einer längeren
                Speicherung (z. B. für einen Talentpool) ausdrücklich zustimmen.
              </p>
            </div>
            <div className="legal-section">
              <h2 className="legal-section__title">
                6. Empfänger und Datenübermittlung in die USA
              </h2>
              <p className="legal-section__text">
                Zur Bereitstellung der Website und der Formulare setzen wir
                folgende Dienstleister ein, die als Auftragsverarbeiter nach
                Art. 28 DSGVO für uns tätig sind:
              </p>
              <ul className="legal-section__list">
                <li>
                  Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA
                  (Hosting und Zwischenspeicher für Bewerbungsunterlagen)
                </li>
                <li>
                  Plus Five Five, Inc. (Resend), 2261 Market Street #5039, San
                  Francisco, CA 94114, USA (E-Mail-Versand der Formulare)
                </li>
              </ul>
              <p className="legal-section__text">
                Beide Anbieter können Daten auch in den USA verarbeiten. Die
                Übermittlung stützt sich auf den Angemessenheitsbeschluss der
                EU-Kommission zum EU-U.S. Data Privacy Framework, nach dem beide
                Anbieter zertifiziert sind, sowie ergänzend auf
                Standardvertragsklauseln (Art. 46 DSGVO). Eine Kopie der
                jeweiligen Garantien können Sie bei uns anfordern.
              </p>
            </div>
            <div className="legal-section">
              <h2 className="legal-section__title">
                7. Cookies und lokale Speicherung
              </h2>
              <p className="legal-section__text">
                Unsere Website verwendet keine Cookies und setzt keine Werkzeuge
                zur Reichweitenmessung, Analyse oder Werbung ein.
              </p>
              <p className="legal-section__text">
                Technisch notwendige Speicherung: Beim ersten Aufruf der Website
                zeigen wir einen mehrsprachigen Willkommenshinweis, und
                gegebenenfalls eine Hinweismeldung (z. B. zu Praxisferien). Ihr
                Browser merkt sich für die Dauer Ihrer Sitzung (Session
                Storage), dass Sie diese Hinweise geschlossen haben. Diese
                Einträge enthalten keine personenbezogenen Daten und werden beim
                Schließen des Browsers bzw. Tabs automatisch gelöscht. Sie sind
                erforderlich, damit die Hinweise nicht bei jedem Seitenwechsel
                erneut erscheinen (§ 25 Abs. 2 Nr. 2 TDDDG).
              </p>
              <p className="legal-section__text">
                Inhalte externer Anbieter (z. B. Google Maps) laden wir nur,
                wenn Sie dies selbst durch einen Klick auslösen (siehe Ziffer
                8).
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">8. Google Maps</h2>
              <p className="legal-section__text">
                Auf unserer Kontaktseite bieten wir eine Karte des
                Kartendienstes Google Maps an, angeboten durch Google Ireland
                Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die
                Karte wird nicht automatisch geladen. Erst wenn Sie auf die
                Schaltfläche „Karte laden“ klicken, wird eine Verbindung zu
                Servern von Google hergestellt. Dabei können Daten (u. a. Ihre
                IP-Adresse) an Google übermittelt und auch in den USA
                verarbeitet werden. Wenn Sie auf „In Google Maps öffnen“
                klicken, werden Sie auf die Website von Google weitergeleitet.
              </p>
              <p className="legal-section__text">
                Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6
                Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Ihre Entscheidung
                wird nicht gespeichert. Sie gilt nur für den aktuellen
                Seitenaufruf, und beim nächsten Besuch müssen Sie die Karte
                erneut laden. Weitere Informationen finden Sie in den
                Datenschutzhinweisen von Google unter{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                .
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">9. Schriftarten</h2>
              <p className="legal-section__text">
                Diese Website verwendet die Schriftarten „Inter“ und „Playfair
                Display“. Die Schriftdateien werden lokal von unserem eigenen
                Hosting ausgeliefert. Beim Aufruf der Website wird dafür keine
                Verbindung zu Servern von Google oder anderen Schriftanbietern
                hergestellt, und es werden keine personenbezogenen Daten an
                diese übermittelt.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">
                10. Online-Terminbuchung über Doctolib
              </h2>
              <p className="legal-section__text">
                Für die Online-Buchung von Diabetes-Sprechstunden verlinken wir
                auf die Terminbuchung des Anbieters Doctolib GmbH, Mehringdamm
                51, 10961 Berlin. Beim Aufruf unserer Website werden keine
                personenbezogenen Daten an Doctolib übertragen. Erst wenn Sie
                auf die Schaltfläche „Online Termin buchen“ klicken, werden Sie
                auf die Website von Doctolib weitergeleitet. Ab diesem Zeitpunkt
                gelten die Datenschutzhinweise von Doctolib, und Doctolib ist
                für die dortige Datenverarbeitung verantwortlich. Weitere
                Informationen finden Sie in der Datenschutzerklärung von
                Doctolib unter{" "}
                <a
                  href="https://www.doctolib.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.doctolib.de
                </a>
                .
              </p>
              <p className="legal-section__text">
                Rechtsgrundlage für die Verlinkung ist Art. 6 Abs. 1 lit. f
                DSGVO. Unser berechtigtes Interesse liegt in einer einfachen
                Terminvereinbarung für unsere Patientinnen und Patienten.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">11. Ihre Rechte</h2>
              <p className="legal-section__text">
                Ihnen stehen im Rahmen der geltenden gesetzlichen Bestimmungen
                folgende Rechte zu:
              </p>
              <ul className="legal-section__list">
                <li>
                  Recht auf Auskunft über Ihre gespeicherten Daten (Art. 15
                  DSGVO)
                </li>
                <li>
                  Recht auf Berichtigung unrichtiger Daten (Art. 16 DSGVO)
                </li>
                <li>Recht auf Löschung Ihrer Daten (Art. 17 DSGVO)</li>
                <li>
                  Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)
                </li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>
                  Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)
                </li>
                <li>
                  Recht auf Widerruf einer erteilten Einwilligung mit Wirkung
                  für die Zukunft
                </li>
                <li>
                  Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde
                </li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">
                12. Zuständige Aufsichtsbehörde
              </h2>
              <p className="legal-section__text">
                Der Hessische Beauftragte für Datenschutz und
                Informationsfreiheit
                <br />
                Postfach 3163, 65021 Wiesbaden
                <br />
                Website:{" "}
                <a
                  href="https://datenschutz.hessen.de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  datenschutz.hessen.de
                </a>
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-section__title">13. Speicherdauer</h2>
              <p className="legal-section__text">
                Sofern innerhalb dieser Datenschutzerklärung keine speziellere
                Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen
                Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt.
                Gesetzliche Aufbewahrungsfristen (z. B. für
                Behandlungsunterlagen gemäß § 630f BGB) bleiben hiervon
                unberührt.
              </p>
            </div>

            <div className="legal-section__note">
              Hinweis: Dieser Text ist ein allgemeiner Entwurf und ersetzt keine
              individuelle Rechtsberatung. Wir empfehlen, diese
              Datenschutzerklärung vor Veröffentlichung durch eine
              Rechtsanwältin bzw. einen Rechtsanwalt prüfen zu lassen —
              insbesondere im Hinblick auf die Verarbeitung von Gesundheitsdaten
              und ärztlichen Schweigepflichten.
            </div>
          </div>

          {/* Legal Nav */}
          <div className="legal-nav">
            <NavLink to="/impressum">Impressum</NavLink>
            <NavLink to="/datenschutz" className="active">
              Datenschutz
            </NavLink>
            <NavLink to="/agb">AGB</NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
