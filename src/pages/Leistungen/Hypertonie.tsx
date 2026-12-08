import { NavLink } from "react-router-dom";
import {
  Weight,
  Heart,
  Activity,
  Salad,
  Stethoscope,
  ArrowRight,
  ChevronRight,
  BarChart2,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import behandlungsraum from "../../assets/images/behandlungsraum3.jpg";

const hypertonie = [
  {
    icon: <BarChart2 size={20} />,
    text: "Diagnostik und Klassifizierung des Bluthochdrucks — Ursachenabklärung und Risikobewertung",
  },
  {
    icon: <Activity size={20} />,
    text: "Langzeit-Blutdruckmessung (24-Stunden-ABDM) zur präzisen Verlaufskontrolle",
  },
  {
    icon: <Stethoscope size={20} />,
    text: "Individuelle medikamentöse Therapie und regelmäßige Anpassung der Behandlung",
  },
  {
    icon: <Salad size={20} />,
    text: "Beratung zu blutdrucksenkenden Lebensstilfaktoren: Ernährung, Bewegung, Stressreduktion",
  },
  {
    icon: <Weight size={20} />,
    text: "Gewichtsmanagement als wichtiger Bestandteil der Blutdrucktherapie",
  },
  {
    icon: <Heart size={20} />,
    text: "Prävention von Folgeerkrankungen wie Herzinfarkt, Schlaganfall und Niereninsuffizienz",
  },
];

const weitereLeistungen = [
  { label: "Adipositas-Therapie", path: "/leistungen/adipositas" },
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Hypertonie-Schulungen", path: "/leistungen/schulungen-hypertonie" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
];

export default function Hypertonie() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={behandlungsraum} alt="Arterielle Hypertonie" />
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
            <span>Arterielle Hypertonie</span>
          </div>
          <div className="leistung-hero__tag">
            <Activity size={14} />
            Blutdruck im Griff
          </div>
          <h1 className="leistung-hero__title">
            Arterielle Hypertonie
            <br />
            (Bluthochdruck)
          </h1>
          <p className="leistung-hero__subtitle">
            Bluthochdruck gehört zu den häufigsten Risikofaktoren für
            schwerwiegende Folgeerkrankungen. In unserer Praxis begleiten wir
            Sie mit individuellen Therapiekonzepten, moderner Diagnostik und
            nachhaltiger Unterstützung — für mehr Gesundheit und Lebensqualität.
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
                Ein dauerhaft erhöhter Blutdruck bleibt oft lange unbemerkt,
                kann aber Herz, Gefäße und Nieren erheblich belasten. Mit einer
                frühzeitigen Diagnostik und einer individuell abgestimmten
                Behandlung lässt sich das Risiko für Folgeerkrankungen deutlich
                senken.
              </p>

              {/* Hypertonie */}
              <div>
                <h2 className="leistung-content__section-title">
                  Unsere Leistungen
                </h2>
                <div className="leistung-list">
                  {hypertonie.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Hinweis-Banner zu Hypertonie-Schulungen */}
                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">Passend dazu</span>
                    <span className="leistung-hint__title">
                      Unsere Hypertonie-Schulungen
                    </span>
                  </div>
                  <NavLink
                    to="/leistungen/schulungen-hypertonie"
                    className="leistung-hint__btn"
                  >
                    Mehr erfahren
                    <ArrowRight size={16} />
                  </NavLink>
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
