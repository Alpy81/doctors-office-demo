import { NavLink } from "react-router-dom";
import {
  HeartPulse,
  Activity,
  Layers,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import behandlungsraum from "../../assets/images/behandlungsraum2.jpg";
import SchulungCtaCard from "../../components/LeistungPage/SchulungCtaCard";

const programme = [
  {
    title: "Zi-Schulung – Chronische Herzinsuffizienz",
    audience: "Für Menschen mit chronischer Herzschwäche",
    points: [
      "Herzinsuffizienz verstehen und Behandlungsmöglichkeiten kennenlernen",
      "Selbstmanagement und frühzeitiges Erkennen von Warnzeichen",
      "Bewegung und körperliche Aktivität bei Herzinsuffizienz",
      "Umgang mit der Erkrankung im Alltag",
      "Wirkung und Bedeutung der medikamentösen Therapie",
    ],
  },
];

const weitereLeistungen = [
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
  { label: "Hypertonie-Schulungen", path: "/leistungen/schulungen-hypertonie" },
  { label: "Asthma-Schulung", path: "/leistungen/schulungen-asthma" },
  { label: "DMP-Programme", path: "/leistungen/dmp" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
];

export default function SchulungenHerzinsuffizienz() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={behandlungsraum} alt="Herzinsuffizienz-Schulung" />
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
            <span>Schulungen</span>
            <ChevronRight size={14} />
            <span>Herzinsuffizienz-Schulung</span>
          </div>
          <div className="leistung-hero__tag">
            <HeartPulse size={14} />
            Herzinsuffizienz-Schulung
          </div>
          <h1 className="leistung-hero__title">
            Gemeinsam für ein <br className="leistung-hero__break" />
            starkes Herz
          </h1>
          <p className="leistung-hero__subtitle">
            Mit einer chronischen Herzschwäche leben bedeutet, den eigenen
            Körper gut zu kennen. Unsere strukturierte Herzinsuffizienz-Schulung
            hilft Ihnen, Ihre Erkrankung besser zu verstehen, Warnzeichen früh
            zu erkennen und den Alltag sicher zu meistern.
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
                Unser erfahrenes Team begleitet Sie Schritt für Schritt —
                verständlich, praxisnah und individuell. Ziel ist es, dass Sie
                Ihre Herzschwäche besser verstehen und aktiv zum Erfolg Ihrer
                Behandlung beitragen können.
              </p>

              {/* Schulungsprogramm */}
              <div>
                <h2 className="leistung-content__section-title">
                  <Activity
                    size={20}
                    style={{
                      display: "inline",
                      marginRight: "8px",
                      verticalAlign: "middle",
                      color: "var(--color-secondary)",
                    }}
                  />
                  Unser Schulungsprogramm
                </h2>
                <div className="leistung-programs">
                  {programme.map((p, i) => (
                    <div className="leistung-program" key={i}>
                      <h3 className="leistung-program__title">{p.title}</h3>
                      <p className="leistung-program__audience">{p.audience}</p>
                      <div className="leistung-program__points">
                        {p.points.map((point, j) => (
                          <div className="leistung-program__point" key={j}>
                            <span className="leistung-program__point-dot" />
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Schulungsumfang */}
              <div>
                <h2 className="leistung-content__section-title">
                  <Layers
                    size={20}
                    style={{
                      display: "inline",
                      marginRight: "8px",
                      verticalAlign: "middle",
                      color: "var(--color-secondary)",
                    }}
                  />
                  Schulungsumfang: 5 Module
                </h2>
                <p className="leistung-content__intro">
                  Die Schulung umfasst 5 Module. Schritt für Schritt vermitteln
                  wir Ihnen das Wissen rund um Ihre Herzinsuffizienz — vom
                  Verständnis der Erkrankung bis zur Bedeutung Ihrer
                  medikamentösen Therapie.
                </p>

                {/* Hinweis-Banner zum DMP */}
                <div className="leistung-hint">
                  <div className="leistung-hint__text">
                    <span className="leistung-hint__label">Passend dazu</span>
                    <span className="leistung-hint__title">
                      DMP Chronische Herzinsuffizienz
                    </span>
                  </div>
                  <NavLink to="/leistungen/dmp" className="leistung-hint__btn">
                    Mehr erfahren
                    <ArrowRight size={16} />
                  </NavLink>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="leistung-sidebar leistung-sidebar--bottom">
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
              <SchulungCtaCard />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
