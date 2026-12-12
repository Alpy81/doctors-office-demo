import { useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import {
  Droplets,
  Baby,
  Activity,
  FlaskConical,
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
  ChevronRight,
  Dna,
  ShieldAlert,
  Pill,
  RotateCcw,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import instrument from "../../assets/images/instrument.jpg";

const diabetesTypen = [
  {
    icon: <Droplets size={22} />,
    title: "Diabetes mellitus Typ 1",
    front:
      "Ein absoluter Mangel des lebenswichtigen Hormons Insulin kennzeichnet den Typ-1-Diabetes. Die Erkrankung kann auch im höheren Lebensalter auftreten.",
    back: "Bei Typ-1-Diabetes handelt es sich um eine Autoimmunerkrankung. Das körpereigene Immunsystem zerstört die insulinproduzierenden Zellen der Bauchspeicheldrüse, sodass nicht mehr ausreichend Insulin gebildet werden kann. Die Erkrankung beginnt häufig im Kindes- oder Jugendalter und macht eine lebenslange Insulintherapie erforderlich.",
  },
  {
    icon: <Activity size={22} />,
    title: "Diabetes mellitus Typ 2",
    front:
      "Typ-2-Diabetes ist eine Stoffwechselerkrankung, bei der die Wirkung des Insulins vermindert ist. Infolgedessen steigen die Blutzuckerwerte an.",
    back: "Durch eine gesunde Ernährung, regelmäßige Bewegung und bei Bedarf eine Gewichtsreduktion lässt sich der Typ-2-Diabetes häufig positiv beeinflussen. Abhängig vom Krankheitsverlauf kann zusätzlich eine medikamentöse Therapie notwendig sein.",
  },
  {
    icon: <Baby size={22} />,
    title: "Schwangerschaftsdiabetes (Gestationsdiabetes)",
    front:
      "Gestationsdiabetes entwickelt sich während der Schwangerschaft. Hormonelle Veränderungen können die Insulinwirkung vermindern und dadurch zu erhöhten Blutzuckerwerten führen.",
    back: "Durch eine rechtzeitige Diagnose und eine gezielte Behandlung während der Schwangerschaft lässt sich das Risiko für Komplikationen bei Mutter und Kind verringern. Auch das langfristige Diabetesrisiko sollte bei der weiteren Betreuung berücksichtigt werden.",
  },
  {
    icon: <Dna size={22} />,
    title: "MODY (Maturity Onset Diabetes of the Young)",
    front:
      "MODY bezeichnet eine seltene, genetisch bedingte Diabetesform, die sich häufig bereits in jungen Jahren bemerkbar macht.",
    back: "Aufgrund seiner Erscheinungsform wird MODY häufig zunächst mit Typ-1- oder Typ-2-Diabetes verwechselt. Die Diagnose kann durch genetische Untersuchungen gesichert werden. Betroffen sind oftmals junge Menschen, auch ohne typische Risikofaktoren wie Übergewicht.",
  },
  {
    icon: <ShieldAlert size={22} />,
    title: "LADA (Latent Autoimmune Diabetes in Adults)",
    front:
      "LADA ist eine autoimmune Diabetesform im Erwachsenenalter, bei der die insulinproduzierenden Zellen der Bauchspeicheldrüse nach und nach zerstört werden.",
    back: "Wegen des langsamen Krankheitsverlaufs wird LADA anfangs häufig als Typ-2-Diabetes diagnostiziert. Im weiteren Verlauf ist meist eine Insulintherapie erforderlich. Eine frühzeitige Erkennung und eine gezielte Behandlung sind wichtig, um diabetesbedingte Komplikationen zu vermeiden.",
  },
  {
    icon: <Pill size={22} />,
    title: "Sekundärer Diabetes",
    front:
      "Ein sekundärer Diabetes kann durch andere Erkrankungen oder die Einnahme bestimmter Medikamente, beispielsweise Kortison, entstehen. Dabei werden die Insulinproduktion oder die Insulinwirkung beeinträchtigt.",
    back: "Zu den möglichen Ursachen zählen das Cushing-Syndrom, eine Pankreatitis sowie weitere hormonelle Störungen. Im Mittelpunkt der Behandlung stehen die Therapie der Grunderkrankung und, falls erforderlich, eine entsprechende Anpassung der Diabetesbehandlung.",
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

const weitereLeistungen = [
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
];

type FlipCardProps = {
  icon: ReactNode;
  title: string;
  front: string;
  back: string;
};

function FlipCard({ icon, title, front, back }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`flipcard${flipped ? " flipcard--flipped" : ""}`}>
      <div className="flipcard__inner">
        {/* Vorderseite */}
        <div
          className="flipcard__face flipcard__face--front"
          aria-hidden={flipped}
        >
          <div className="flipcard__icon">{icon}</div>
          <h3 className="flipcard__title">{title}</h3>
          <p className="flipcard__text">{front}</p>
          <button
            type="button"
            className="flipcard__btn"
            onClick={() => setFlipped(true)}
            tabIndex={flipped ? -1 : 0}
          >
            Mehr erfahren
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Rückseite */}
        <div
          className="flipcard__face flipcard__face--back"
          aria-hidden={!flipped}
        >
          <h3 className="flipcard__title">{title}</h3>
          <p className="flipcard__text">{back}</p>
          <button
            type="button"
            className="flipcard__btn"
            onClick={() => setFlipped(false)}
            tabIndex={flipped ? 0 : -1}
          >
            <RotateCcw size={14} />
            Zurück
          </button>
        </div>
      </div>
    </div>
  );
}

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

              {/* Diabetes-Typen (Flip-Karten) */}
              <div>
                <h2 className="leistung-content__section-title">
                  Diabetes-Typen im Überblick
                </h2>
                <div className="flipcard-grid">
                  {diabetesTypen.map((item) => (
                    <FlipCard key={item.title} {...item} />
                  ))}
                </div>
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
