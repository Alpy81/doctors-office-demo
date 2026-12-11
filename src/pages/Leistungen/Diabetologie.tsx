import { NavLink } from "react-router-dom";
import {
  Droplets,
  Stethoscope,
  Baby,
  Activity,
  Heart,
  BookOpen,
  ClipboardList,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Users,
  CalendarCheck,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import instrument from "../../assets/images/instrument.jpg";

const schwerpunkte = [
  {
    icon: <Microscope size={20} />,
    text: "Diagnostik: Feststellung des Diabetestyps – Typ 1, Typ 2, Schwangerschaftsdiabetes sowie Sonderformen (LADA, MODY, pankreopriver Diabetes)",
  },
  {
    icon: <Stethoscope size={20} />,
    text: "Individuelle Therapie: Lebensstilberatung, Tabletten, GLP-1 Rezeptor-Agonisten und duale GIP/GLP-1-Rezeptor-Agonisten bis hin zu verschiedenen Insulintherapien (konventionelle und intensivierte Insulintherapie, Insulinpumpentherapie und AID-Systeme)",
  },
  {
    icon: <Baby size={20} />,
    text: "Kinderwunsch & Schwangerschaft: Beratung bei Kinderwunsch sowie Behandlung und Schulung bei vorbestehendem Diabetes und Gestationsdiabetes",
  },
  {
    icon: <Activity size={20} />,
    text: "Moderne Glukosemessung: Einsatz von rtCGM- und FGM-Systemen für eine präzise Blutzuckerkontrolle",
  },
  {
    icon: <Heart size={20} />,
    text: "Folge- & Begleiterkrankungen: Früherkennung von diabetischem Fußsyndrom, Neuropathie, Gefäß-, Herz- und Nierenerkrankungen sowie Bluthochdruck und Fettstoffwechselstörungen",
  },
  {
    icon: <BookOpen size={20} />,
    text: "Schulungen: Praxisnahe Einzel- und Gruppenschulungen für Patienten und Angehörige zur Stärkung von Wissen und Handlungssicherheit",
  },
];

const checkups = [
  {
    icon: <Droplets size={20} />,
    text: "Blutzuckermessung (Nüchternblutzucker)",
  },
  {
    icon: <FlaskConical size={20} />,
    text: "Oraler Glukosetoleranztest (OGTT): Messung des Blutzuckers über mehrere Stunden nach Einnahme einer Glukoselösung",
  },
  {
    icon: <Activity size={20} />,
    text: "Berechnung des HOMA-Index zur Abklärung einer möglichen Insulinresistenz",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Screening bei Risikopatienten zur frühzeitigen Erkennung von Prädiabetes oder metabolischem Syndrom",
  },
];

const dmpTyp1 = [
  {
    icon: <Droplets size={20} />,
    text: "Regelmäßige HbA1c-Kontrollen und individuelle Therapieanpassung",
  },
  {
    icon: <Activity size={20} />,
    text: "Optimierung der Insulintherapie — intensivierte Insulintherapie, Insulinpumpentherapie und AID-Systeme",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Früherkennung und Behandlung von Folgeerkrankungen wie Neuropathie, Nephropathie und Retinopathie",
  },
  {
    icon: <BookOpen size={20} />,
    text: "Strukturierte Schulungen zur Stärkung der Eigenverantwortung und Handlungssicherheit",
  },
  {
    icon: <Heart size={20} />,
    text: "Betreuung bei Begleiterkrankungen wie Bluthochdruck und Fettstoffwechselstörungen",
  },
  {
    icon: <ClipboardList size={20} />,
    text: "Führung und Aktualisierung des Diabetes-Passes sowie vollständige Dokumentation",
  },
];

const dmpTyp2 = [
  {
    icon: <Stethoscope size={20} />,
    text: "Umfassende Erstuntersuchung und Einschreibung ins DMP mit individuellem Behandlungsplan",
  },
  {
    icon: <Droplets size={20} />,
    text: "Regelmäßige Blutzucker- und HbA1c-Kontrollen sowie Anpassung der medikamentösen Therapie",
  },
  {
    icon: <Activity size={20} />,
    text: "Beratung zu Lebensstiländerungen: Ernährung, Bewegung und Gewichtsreduktion",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Vorsorgeuntersuchungen zur Früherkennung diabetischer Folgeschäden an Augen, Nieren, Nerven und Gefäßen",
  },
  {
    icon: <Users size={20} />,
    text: "Einbeziehung von Angehörigen und koordinierte Zusammenarbeit mit Fachärzten und Therapeuten",
  },
  {
    icon: <BookOpen size={20} />,
    text: "Teilnahme an Schulungsprogrammen zur Stärkung von Wissen und Eigenverantwortung",
  },
];

const weitereLeistungen = [
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
];

export default function Diabetologie() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={instrument} alt="Medizinische Geräte" />
        </div>
        <div className="leistung-hero__overlay" />
        <div className="leistung-hero__deco">
          <div className="leistung-hero__deco-circle leistung-hero__deco-circle--1" />
          <div className="leistung-hero__deco-circle leistung-hero__deco-circle--2" />
        </div>
        <div className="leistung-hero__content">
          <div className="leistung-hero__breadcrumb">
            <NavLink to="/">Startseite</NavLink>
            <ChevronRight size={14} />
            <span>Leistungen</span>
            <ChevronRight size={14} />
            <span>Diabetologie</span>
          </div>
          <div className="leistung-hero__tag">
            <Droplets size={14} />
            Alle Diabetesformen inkl. Schwangerschaftsdiabetes
          </div>
          <h1 className="leistung-hero__title">
            Diabetologische Schwerpunktpraxis
          </h1>
          <p className="leistung-hero__subtitle">
            In unserer Praxis begleiten wir Menschen mit allen Formen von
            Diabetes – von der ersten Diagnose bis zur langfristigen
            Therapieanpassung. Wir verbinden moderne Medizin mit verständlicher
            Aufklärung und persönlicher Unterstützung, damit Sie im Alltag
            sicher und selbstbestimmt handeln können.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="leistung-main">
        <div className="container">
          <div className="leistung-main__inner">
            {/* Content */}
            <div className="leistung-content">
              <p className="leistung-content__intro">
                Als spezialisierte Diabetologiepraxis bieten wir Ihnen eine
                ganzheitliche Betreuung — von der Diagnose über die Therapie bis
                hin zur Schulung und Begleitung im Alltag. Unser Ziel ist es,
                dass Sie Ihren Diabetes verstehen und sicher damit leben können.
              </p>

              {/* Schwerpunkte */}
              <div>
                <h2 className="leistung-content__section-title">
                  Unsere Schwerpunkte im Überblick
                </h2>
                <div className="leistung-list">
                  {schwerpunkte.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DMP Diabetes Typ 1 */}
              <div>
                <h2 className="leistung-content__section-title">
                  DMP Diabetes Typ 1
                </h2>
                <div className="leistung-list">
                  {dmpTyp1.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DMP Diabetes Typ 2 */}
              <div>
                <h2 className="leistung-content__section-title">
                  DMP Diabetes Typ 2
                </h2>
                <div className="leistung-list">
                  {dmpTyp2.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Hinweis-Banner zu Diabetes-Schulungen */}
                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">
                      Wissen & Sicherheit im Alltag
                    </span>
                    <span className="leistung-hint__title">
                      Unsere Diabetes-Schulungen
                    </span>
                  </div>
                  <NavLink
                    to="/leistungen/schulungen-diabetes"
                    className="leistung-hint__btn"
                  >
                    Mehr erfahren
                    <ArrowRight size={16} />
                  </NavLink>
                </div>
              </div>

              {/* Check-ups */}
              <div>
                <h2 className="leistung-content__section-title">
                  Weitere Check-ups
                </h2>
                <div className="leistung-list">
                  {checkups.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="leistung-sidebar leistung-sidebar--offset">
              {/* CTA Card */}
              <div className="leistung-sidebar__card leistung-sidebar__card--cta">
                <h3 className="leistung-sidebar__title">Termin vereinbaren</h3>
                <p className="leistung-sidebar__text">
                  Wir sind für Sie da — rufen Sie uns an oder schreiben Sie uns.
                  Wir freuen uns auf Sie.
                </p>
                <NavLink to="/kontakt" className="leistung-sidebar__btn">
                  <CalendarCheck size={17} />
                  Jetzt Termin buchen
                </NavLink>
              </div>

              {/* Weitere Leistungen */}
              <div className="leistung-sidebar__card">
                <h3 className="leistung-sidebar__title">Weitere Leistungen</h3>
                <div className="leistung-sidebar__links">
                  {weitereLeistungen.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className="leistung-sidebar__link"
                    >
                      <ArrowRight size={15} />
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
