import { NavLink } from "react-router-dom";
import {
  ShieldCheck,
  Droplets,
  FlaskConical,
  Activity,
  Microscope,
  Heart,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import behandlungsraum from "../../assets/images/behandlungsraum2.jpg";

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
    icon: <Activity size={20} />,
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
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={behandlungsraum} alt="Vorsorge & Check-up" />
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
            <span>Vorsorge & Check-up</span>
          </div>
          <div className="leistung-hero__tag">
            <ShieldCheck size={14} />
            Früherkennung & Prävention
          </div>
          <h1 className="leistung-hero__title">
            Vorsorge und Gesundheits- Check-up
          </h1>
          {/* Hero-Info: Kassenleistungen */}
          <div className="leistung-hero__info">
            <p className="leistung-hero__info-lead">
              Die gesetzliche Krankenkasse übernimmt die Kosten für folgende
              Vorsorgeuntersuchungen:
            </p>
            <ul className="leistung-hero__facts">
              <li className="leistung-hero__fact">
                <span className="leistung-hero__fact-badge">
                  18 bis 34 Jahre
                </span>
                <span className="leistung-hero__fact-text">
                  Einmaliger Gesundheits-Check-up.
                </span>
              </li>
              <li className="leistung-hero__fact">
                <span className="leistung-hero__fact-badge">Ab 35 Jahren</span>
                <span className="leistung-hero__fact-text">
                  Gesundheits-Check-up alle drei Jahre (im Hausarztprogramm
                  [HZV] alle zwei Jahre).
                </span>
              </li>
              <li className="leistung-hero__fact">
                <span className="leistung-hero__fact-badge">Ab 50 Jahren</span>
                <span className="leistung-hero__fact-text">
                  Darmkrebsfrüherkennung mit einem immunologischen Stuhltest
                  (iFOBT) alle zwei Jahre.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="leistung-main">
        <div className="container">
          <div className="leistung-main__inner">
            {/* Content */}
            <div className="leistung-content">
              <p className="leistung-content__intro">
                Zusätzlich zu den regulären Untersuchungen bieten wir in unserer
                Praxis verschiedene Vorsorge- und Kontrolluntersuchungen zur
                Früherkennung von Stoffwechselstörungen und weiteren
                Erkrankungen an. Unser Ziel ist es, Risiken frühzeitig zu
                erkennen und gemeinsam mit Ihnen gegenzusteuern — für ein langes
                und gesundes Leben.
              </p>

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
