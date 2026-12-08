import { NavLink } from "react-router-dom";
import {
  Weight,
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
    text: "Begleitung bei bestehenden Begleiterkrankungen.",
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
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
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
            <Weight size={14} />
            Gewicht nachhaltig im Griff
          </div>
          <h1 className="leistung-hero__title">Adipositas-Therapie</h1>
          <p className="leistung-hero__subtitle">
            <strong id="igel">
              IGeL-Leistung – Die Kosten für diese Sprechstunde tragen Sie
              selbst.
            </strong>
          </p>
          <p className="leistung-hero__subtitle">
            In der Praxis Chadli beraten und begleiten wir Sie persönlich bei
            Übergewicht und Adipositas. Gemeinsam besprechen wir, welche
            Behandlung zu Ihrer gesundheitlichen Situation und Ihrem Alltag
            passt.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="leistung-main">
        <div className="container">
          <div className="leistung-main__inner">
            {/* Content */}
            <div className="leistung-content">
              <div className="leistung-content__group">
                <p className="leistung-content__intro">
                  Übergewicht und Adipositas können die Gesundheit erheblich
                  belasten und das Risiko für Folgeerkrankungen wie Diabetes,
                  Bluthochdruck oder Herz-Kreislauf-Erkrankungen deutlich
                  erhöhen. Unsere Praxis verfügt über die anerkannte
                  Zusatzqualifikation Adipositas (DAG/DDG) und bietet Ihnen eine
                  fachgerechte sowie individuelle Betreuung an.
                </p>

                {/* Neuer Inhalt: Adipositas-Sprechstunde */}
                <div style={{ marginTop: "3rem" }}>
                  <h2 className="leistung-content__section-title">
                    Der erste Termin
                  </h2>
                  <p className="leistung-content__intro">
                    Beim ersten Termin sprechen wir mit Ihnen über Ihre
                    Gewichtsentwicklung, bisherige Behandlungen und Ihre Ziele.
                    Dabei berücksichtigen wir auch Ihre Medikamente und mögliche
                    Begleiterkrankungen wie Diabetes oder Bluthochdruck.
                  </p>
                </div>

                <div style={{ marginTop: "3rem" }}>
                  <h2 className="leistung-content__section-title">
                    Therapiemöglichkeiten
                  </h2>
                  <p className="leistung-content__intro">
                    <strong>Ernährung und Bewegung</strong> – Wir besprechen
                    konkrete Schritte, die Sie in Ihrem Alltag umsetzen können.
                  </p>
                  <p className="leistung-content__intro">
                    <strong>Medikamentöse Behandlung</strong> – Wenn eine
                    medikamentöse Behandlung für Sie infrage kommt, besprechen
                    wir mit Ihnen den möglichen Nutzen, die Risiken und den
                    Ablauf.
                  </p>
                  <p className="leistung-content__intro">
                    <strong>Ärztliche Verlaufskontrollen</strong> – Bei
                    Folgeterminen besprechen wir, wie es Ihnen mit der
                    Behandlung geht und ob wir etwas anpassen sollten.
                  </p>
                </div>

                <div style={{ marginTop: "3rem" }}>
                  <h2 className="leistung-content__section-title">
                    BMI und Körperzusammensetzung
                  </h2>
                  <p className="leistung-content__intro">
                    Beim ersten Termin messen wir Ihre Körpergröße und Ihr
                    Gewicht und berechnen Ihren Body-Mass-Index (BMI). Bei
                    Bedarf ergänzen wir die Untersuchung durch eine
                    bioelektrische Impedanzanalyse (BIA). Damit können wir Ihre
                    Fettmasse und fettfreie Masse einschätzen und die Werte bei
                    Folgeterminen vergleichen.
                  </p>
                </div>

                {/* Adipositas */}
                <div style={{ marginTop: "3rem" }}>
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

                <div style={{ marginTop: "3rem" }}>
                  <h2 className="leistung-content__section-title">
                    Kosten der IGeL-Leistung
                  </h2>
                  <p className="leistung-content__intro">
                    Unsere Adipositas-Sprechstunde ist eine{" "}
                    <strong>individuelle Gesundheitsleistung (IGeL)</strong>.
                    Das bedeutet, dass Sie die Kosten selbst tragen. Über die
                    voraussichtlichen Kosten informieren wir Sie vorab.
                  </p>
                </div>

                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">
                      Adipositas-Sprechstunde
                    </span>
                    <span className="leistung-hint__title">
                      Termin zur Adipositas-Sprechstunde anfragen
                    </span>
                  </div>
                  <NavLink to="/kontakt" className="leistung-hint__btn">
                    Termin anfragen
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
