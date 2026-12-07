import { NavLink } from "react-router-dom";
import {
  Scale,
  Heart,
  Activity,
  ShieldCheck,
  Salad,
  ClipboardList,
  TrendingDown,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import behandlungsraum from "../../assets/images/behandlungsraum2.jpg";

const adipositas = [
  {
    icon: <ClipboardList size={20} />,
    text: "Gründliche Diagnostik und Einschätzung persönlicher Risikofaktoren",
  },
  {
    icon: <Salad size={20} />,
    text: "Individuelle Beratung zu Ernährung, Bewegung und gesundem Alltag",
  },
  {
    icon: <TrendingDown size={20} />,
    text: "Unterstützung bei der Gewichtsreduktion mit strukturierten Programmen",
  },
  {
    icon: <Heart size={20} />,
    text: "Begleitung bei bestehenden Begleiterkrankungen wie Diabetes, Bluthochdruck und Fettstoffwechselstörungen",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Anerkannte Zusatzqualifikation Adipositas (DAG/DDG) — fachgerechte und zertifizierte Betreuung",
  },
  {
    icon: <Activity size={20} />,
    text: "Langfristige Begleitung auf dem Weg zu einem gesünderen Lebensstil",
  },
];

const weitereLeistungen = [
  { label: "Arterielle Hypertonie", path: "/leistungen/hypertonie" },
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Schulungen & Ernährungsberatung", path: "/leistungen/schulungen" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
];

export default function Adipositas() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={behandlungsraum} alt="Adipositas-Therapie" />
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
            <span>Adipositas-Therapie</span>
          </div>
          <div className="leistung-hero__tag">
            <Scale size={14} />
            Gewicht nachhaltig im Griff
          </div>
          <h1 className="leistung-hero__title">Adipositas-Therapie</h1>
          <p className="leistung-hero__subtitle">
            Übergewicht gehört zu den häufigsten Risikofaktoren für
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
                Übergewicht und Adipositas können die Gesundheit erheblich
                belasten und das Risiko für Folgeerkrankungen wie Diabetes,
                Bluthochdruck oder Herz-Kreislauf-Erkrankungen deutlich erhöhen.
                Unsere Praxis verfügt über die anerkannte Zusatzqualifikation
                Adipositas (DAG/DDG) und bietet Ihnen eine fachgerechte sowie
                individuelle Betreuung an.
              </p>

              {/* Adipositas */}
              <div>
                <h2 className="leistung-content__section-title">
                  Unsere Leistungen
                </h2>
                <div className="leistung-list">
                  {adipositas.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <span className="leistung-list__text">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Hinweis-Banner zu Hypertonie */}
                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">Passend dazu</span>
                    <span className="leistung-hint__title">
                      Arterielle Hypertonie (Bluthochdruck)
                    </span>
                  </div>
                  <NavLink
                    to="/leistungen/hypertonie"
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
