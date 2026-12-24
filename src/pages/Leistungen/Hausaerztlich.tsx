import { NavLink } from "react-router-dom";
import {
  Stethoscope,
  FlaskConical,
  Heart,
  Activity,
  Clock,
  Microscope,
  ShieldCheck,
  Scissors,
  CalendarCheck,
  Brain,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import behandlungsraum from "../../assets/images/behandlungsraum2.jpg";

const leistungen = [
  {
    icon: <FlaskConical size={20} />,
    text: "Laboruntersuchungen\n(Blut, Stuhl und Urin)",
  },
  { icon: <Activity size={20} />, text: "EKG-Messung" },
  { icon: <Clock size={20} />, text: "Langzeit-Blutdruckmessung" },
  {
    icon: <Microscope size={20} />,
    text: "Ultraschall der Bauchorgane, Schilddrüse und Halsschlagader",
  },
  { icon: <ShieldCheck size={20} />, text: "Schilddrüsen-Diagnostik" },
  {
    icon: <Heart size={20} />,
    text: "Betreuung bei chronischen Erkrankungen (DMP)",
  },
  { icon: <Scissors size={20} />, text: "Behandlung akuter Wunden" },
  {
    icon: <CalendarCheck size={20} />,
    text: "Gesundheits-Check-ups",
    link: "/leistungen/vorsorge",
  },
  { icon: <Stethoscope size={20} />, text: "Vorbereitung auf Operationen" },
  { icon: <Brain size={20} />, text: "Psychosomatische Grundversorgung" },
];

const weitereLeistungen = [
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  { label: "Diabetes-Schulungen", path: "/leistungen/schulungen-diabetes" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
  { label: "Impfungen", path: "/leistungen/impfungen" },
];

export default function Hausaerztlich() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={behandlungsraum} alt="Behandlungsraum" />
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
            <span>Hausärztliche Versorgung</span>
          </div>
          <div className="leistung-hero__tag">
            <Stethoscope size={14} />
            Hausarzt & Allgemeinmedizin
          </div>
          <h1 className="leistung-hero__title">Hausärztliche Versorgung</h1>
          <p className="leistung-hero__subtitle">
            Wir sind Ihre erste Anlaufstelle bei akuten Beschwerden, für
            Vorsorgeuntersuchungen und für die langfristige Betreuung bei
            chronischen Erkrankungen.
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
                Wir begleiten Sie auch nach einem Krankenhausaufenthalt und
                koordinieren bei Bedarf die weitere Behandlung mit
                Facharztpraxen. Wenn Sie am Hausarztprogramm (HZV) teilnehmen
                möchten, informieren wir Sie gerne über die Einschreibung in
                unserer Praxis.
              </p>

              <div>
                <h2 className="leistung-content__section-title">
                  Unsere hausärztlichen Leistungen im Überblick
                </h2>
                <div className="leistung-list">
                  {leistungen.map((item, i) => (
                    <div className="leistung-list__item" key={i}>
                      <div className="leistung-list__icon">{item.icon}</div>
                      <div className="leistung-list__content">
                        <span className="leistung-list__text">{item.text}</span>
                        {item.link && (
                          <NavLink
                            to={item.link}
                            className="leistung-list__link"
                          >
                            Mehr erfahren
                            <ArrowRight size={14} />
                          </NavLink>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="leistung-sidebar">
              {/* Spacer — ersetzt den entfernten CTA-Block für einheitliche Höhe */}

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
