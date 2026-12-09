import { NavLink } from "react-router-dom";
import {
  Star,
  FlaskConical,
  Droplets,
  FileText,
  Scan,
  Activity,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  ChevronRight,
  HeartPulse,
} from "lucide-react";
import "../../components/LeistungPage/LeistungPage.css";
import behandlungsraum from "../../assets/images/behandlungsraum2.jpg";

const igel = [
  {
    icon: <FlaskConical size={20} />,
    text: "Erweiterte Blutuntersuchungen: Vitamin- und Mineralstoffbestimmungen (z. B. Vitamin D, B12, Eisen, Zink)",
  },
  {
    icon: <Droplets size={20} />,
    text: "Infusionstherapie, Vitamin- und Mineralstoffinfusionen nach ärztlicher Beratung",
  },
  {
    icon: <FileText size={20} />,
    text: "Ausstellung ärztlicher Atteste und Bescheinigungen (z. B. Sporttauglichkeit, Führerschein, Reiseunfähigkeit)",
  },
  {
    icon: <Scan size={20} />,
    text: "Ultraschall der Halsschlagadern - Untersuchung nach individueller ärztlicher Beratung",
  },
  {
    icon: <Activity size={20} />,
    text: "Adipositas-Sprechstunde, Ärztlich begleitete Gewichtsreduktion",
    link: "/leistungen/adipositas",
  },
  {
    icon: <ShieldCheck size={20} />,
    text: "Körperzusammensetzungsanalyse (BIA) - Analyse der Fettmasse und fettfreien Masse",
  },
  {
    icon: <HeartPulse size={20} />,
    text: "Erweiterte Vorsorgeuntersuchungen über den gesetzlichen Leistungsumfang hinaus",
  },
  {
    icon: <Stethoscope size={20} />,
    text: "Reisemedizinische Beratung, Individuelle Beratung zu Reiseimpfungen",
  },
];

const weitereLeistungen = [
  { label: "Hausärztliche Versorgung", path: "/leistungen/hausaerztlich" },
  { label: "Internistische Leistungen", path: "/leistungen/internistisch" },
  { label: "Vorsorge & Check-up", path: "/leistungen/vorsorge" },
  { label: "Diabetologie", path: "/leistungen/diabetologie" },
  { label: "Impfungen", path: "/leistungen/impfungen" },
];

export default function IGeL() {
  return (
    <>
      {/* Hero */}
      <section className="leistung-hero">
        <div className="leistung-hero__bg">
          <img src={behandlungsraum} alt="IGeL-Leistungen" />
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
            <span>IGeL-Leistungen</span>
          </div>
          <div className="leistung-hero__tag">
            <Star size={14} />
            Individuelle Gesundheitsleistungen
          </div>
          <h1 className="leistung-hero__title">IGeL-Leistungen</h1>
          <p className="leistung-hero__subtitle">
            Zusätzlich zu den regulären Leistungen der Krankenkassen bieten wir
            in unserer Praxis ausgewählte Selbstzahlerleistungen an — für alle,
            die mehr für ihre Gesundheit tun möchten. Vorab beraten wir Sie
            selbstverständlich ausführlich über Sinn, Nutzen und Kosten.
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
                Individuelle Gesundheitsleistungen (IGeL) sind freiwillige
                Zusatzleistungen, die in der Regel nicht von den gesetzlichen
                Krankenkassen übernommen werden. Vor der Durchführung
                informieren wir Sie ausführlich über den möglichen Nutzen, die
                Risiken und die entstehenden Kosten. Die Abrechnung ärztlicher
                Leistungen erfolgt nach der Gebührenordnung für Ärzte (GOÄ).
              </p>

              <div>
                <h2 className="leistung-content__section-title">
                  Unsere IGeL-Leistungen im Überblick
                </h2>
                <div className="leistung-list">
                  {igel.map((item, i) => (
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
