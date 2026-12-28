import { NavLink } from "react-router-dom";
import {
  ShieldCheck,
  Droplets,
  FlaskConical,
  Calculator,
  Microscope,
  Heart,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import HeroSlider from "../../components/LeistungPage/HeroSlider";
import blutabnahme from "../../assets/images/blutabnahme.webp";

const heroSlides = [
  {
    src: blutabnahme,
    alt: "Blutabnahme in der Praxis Chadli",
  },
];

const vorsorge = [
  {
    icon: <Droplets size={20} />,
    text: "Blutzuckermessung (Nüchternblutzucker)",
  },
  {
    icon: <FlaskConical size={20} />,
    text: "Oraler Glukosetoleranztest (OGTT): Messung des Blutzuckers über mehrere Stunden nach Einnahme einer Glukoselösung",
  },
  {
    icon: <Calculator size={20} />,
    text: "Berechnung des HOMA-Index zur Abklärung einer möglichen Insulinresistenz",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Screening bei Risikopatienten zur frühzeitigen Erkennung von Prädiabetes oder metabolischem Syndrom",
  },
  {
    icon: <Heart size={20} />,
    text: "Herz-Kreislauf-Vorsorge: Blutdruckmessung, EKG und Langzeit-Blutdruckmessung",
  },
  {
    icon: <Microscope size={20} />,
    text: "Laboruntersuchungen: Blutbild, Cholesterin, Schilddrüsenwerte und weitere Stoffwechselparameter",
  },
];

const weitereLeistungen = [
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "IGeL-Leistungen", path: "/leistungen/igel" },
];

export default function Vorsorge() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero leistung-hero--slider">
        <div className="leistung-hero__overlay" />
        <div className="leistung-hero__deco">
          <div className="leistung-hero__deco-circle leistung-hero__deco-circle--1" />
          <div className="leistung-hero__deco-circle leistung-hero__deco-circle--2" />
        </div>
        <div className="leistung-hero__content">
          <div className="leistung-hero__text">
            <div className="leistung-hero__breadcrumb">
              <NavLink to="/">Startseite</NavLink>
              <ChevronRight size={14} />
              <span>Leistungen</span>
              <ChevronRight size={14} />
              <span>Vorsorge & Check-up</span>
            </div>
            <div className="leistung-hero__tag">
              <ShieldCheck size={14} />
              Früherkennung & Prävention
            </div>
            <h1 className="leistung-hero__title">
              Vorsorge und Gesundheits-
              <span style={{ whiteSpace: "nowrap" }}>Check-up</span>
            </h1>
            <p className="leistung-hero__subtitle">
              Mit Vorsorgeuntersuchungen können wir gesundheitliche Risiken
              frühzeitig erkennen. Wir beraten Sie, welche Untersuchungen für
              Sie sinnvoll sind, und besprechen die Ergebnisse mit Ihnen.
            </p>
          </div>
          <HeroSlider slides={heroSlides} />
        </div>
      </section>

      {/* Main */}
      <section className="leistung-main">
        <div className="container">
          <div className="leistung-main__inner">
            {/* Content */}
            <div className="leistung-content">
              {/* Info: Kassenleistungen */}
              <div className="leistung-kasse">
                <p className="leistung-kasse__lead">
                  Die gesetzliche Krankenkasse übernimmt die Kosten{" "}
                  <span style={{ whiteSpace: "nowrap" }}>für folgende</span>{" "}
                  Untersuchungen:
                </p>
                <ul className="leistung-kasse__facts">
                  <li className="leistung-kasse__fact">
                    <span className="leistung-kasse__badge">
                      18 bis 34 Jahre
                    </span>
                    <span className="leistung-kasse__text">
                      Einmaliger Gesundheits-Check-up.
                    </span>
                  </li>
                  <li className="leistung-kasse__fact">
                    <span className="leistung-kasse__badge">Ab 35 Jahren</span>
                    <span className="leistung-kasse__text">
                      Gesundheits-Check-up alle drei Jahre (im Hausarztprogramm
                      [HZV] alle zwei Jahre).
                    </span>
                  </li>
                  <li className="leistung-kasse__fact">
                    <span className="leistung-kasse__badge">Ab 50 Jahren</span>
                    <span className="leistung-kasse__text">
                      Darmkrebsfrüherkennung mit einem immunologischen Stuhltest
                      (iFOBT) alle zwei Jahre.
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="leistung-content__section-title">
                  Weitere Untersuchungen in unserer Praxis
                </h2>
                <div className="leistung-list">
                  {vorsorge.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="leistung-sidebar">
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
