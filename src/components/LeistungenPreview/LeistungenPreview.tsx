import { NavLink } from "react-router-dom";
import {
  Stethoscope,
  Heart,
  Droplets,
  BookOpen,
  ShieldCheck,
  Syringe,
  Brain,
  ClipboardList,
  Weight,
  Star,
  ArrowRight,
  HeartPulse,
  Gauge,
  Wind,
  HeartHandshake,
  ShieldPlus,
  Activity,
  GraduationCap,
} from "lucide-react";
import "./LeistungenPreview.css";

const kategorien = [
  {
    id: "grundversorgung",
    icon: <HeartHandshake size={24} />,
    title: "Grundversorgung",
    text: "Ihre erste Anlaufstelle bei allen gesundheitlichen Fragen.",
    items: [
      {
        icon: <Stethoscope size={26} />,
        iconClass: "icon--navy",
        title: "Hausärztliche Versorgung",
        text: "Umfassende Grundversorgung für Ihre Gesundheit — von der Diagnose bis zur Nachsorge.",
        path: "/leistungen/hausaerztlich",
      },
      {
        icon: <Heart size={26} />,
        iconClass: "icon--red",
        title: "Internistische Leistungen",
        text: "Innere Medizin auf höchstem Niveau — präzise Diagnostik und individuelle Therapie.",
        path: "/leistungen/internistisch",
      },
      {
        icon: <Brain size={26} />,
        iconClass: "icon--orange",
        title: "Psychosomatische Grundversorgung",
        text: "Körper und Seele im Gleichgewicht durch einfühlsame psychosomatische Grundversorgung.",
        path: "/leistungen/psychosomatik",
      },
    ],
  },
  {
    id: "vorsorge",
    icon: <ShieldPlus size={24} />,
    title: "Vorsorge und Prävention",
    text: "Früherkennung und Schutz für jede Lebensphase.",
    items: [
      {
        icon: <ShieldCheck size={26} />,
        iconClass: "icon--green",
        title: "Vorsorge und Gesundheits-Check-up",
        text: "Früherkennung schützt - professionelle Vorsorgeuntersuchungen für jede Lebensphase.",
        path: "/leistungen/vorsorge",
      },
      {
        icon: <Syringe size={26} />,
        iconClass: "icon--purple",
        title: "Impfungen",
        text: "Sicher und gut beraten mit allen empfohlenen Schutzimpfungen für Kinder und Erwachsene.",
        path: "/leistungen/impfungen",
      },
      {
        icon: <Star size={26} />,
        iconClass: "icon--pink",
        title: "IGeL-Leistungen",
        text: "Individuelle Gesundheitsleistungen für alle, die mehr für ihre Gesundheit tun möchten.",
        path: "/leistungen/igel",
      },
    ],
  },
  {
    id: "diabetes",
    icon: <Activity size={24} />,
    title: "Diabetes und Stoffwechsel",
    text: "Unser Schwerpunkt: spezialisierte und einfühlsame Betreuung.",
    items: [
      {
        icon: <Droplets size={26} />,
        iconClass: "icon--blue",
        title: "Diabetologie",
        text: "Alle Diabetesformen inkl. Schwangerschaftsdiabetes, spezialisierte und einfühlsame Betreuung.",
        path: "/leistungen/diabetologie",
      },
      {
        icon: <ClipboardList size={26} />,
        iconClass: "icon--navy",
        title: "DMP-Programme",
        text: "Strukturierte Behandlungsprogramme bei Diabetes mellitus Typ 1 und Typ 2 — langfristig und wirksam.",
        path: "/leistungen/dmp",
      },
      {
        icon: <Weight size={26} />,
        iconClass: "icon--teal",
        title: "Adipositas-Therapie",
        text: "Gewicht nachhaltig im Griff durch individuelle Therapiekonzepte mit anerkannter Zusatzqualifikation.",
        path: "/leistungen/adipositas",
      },
    ],
  },
  {
    id: "schulungen",
    icon: <GraduationCap size={24} />,
    title: "Patientenschulungen",
    text: "Wissen ist Gesundheit — strukturierte Schulungen für mehr Sicherheit im Alltag.",
    items: [
      {
        icon: <BookOpen size={26} />,
        iconClass: "icon--teal",
        title: "Diabetes-Schulungen",
        text: "Wissen ist Gesundheit.\nWir begleiten Sie mit strukturierten Schulungen im Umgang mit Ihrem Diabetes.",
        path: "/leistungen/schulungen-diabetes",
      },
      {
        icon: <Gauge size={26} />,
        iconClass: "icon--red",
        title: "Hypertonie-Schulung",
        text: "Blutdruck verstehen und im Griff behalten — Schulung für Menschen mit Bluthochdruck.",
        path: "/leistungen/schulungen-hypertonie",
      },
      {
        icon: <Wind size={26} />,
        iconClass: "icon--blue",
        title: "Asthma-Schulung",
        text: "Sicher atmen im Alltag — Schulung zum Umgang mit Asthma und Ihrer Therapie.",
        path: "/leistungen/schulungen-asthma",
      },
      {
        icon: <HeartPulse size={26} />,
        iconClass: "icon--pink",
        title: "HI-Schulung",
        text: "Herzinsuffienz im Blick — Schulung zu Warnzeichen, Selbstmanagement und Therapie.",
        path: "/leistungen/schulungen-herzinsuffizienz",
      },
    ],
  },
];

export default function LeistungenPreview() {
  return (
    <section className="leistungen-preview">
      <div className="container">
        {/* Header */}
        <div className="leistungen-preview__header">
          <span className="leistungen-preview__tag">Unser Angebot</span>
          <h2 className="leistungen-preview__title">
            Leistungen für Ihre Gesundheit
          </h2>
          <p className="leistungen-preview__subtitle">
            Von der hausärztlichen Grundversorgung bis zur spezialisierten
            Diabetologie — wir sind für Sie da.
          </p>
        </div>

        {/* Kategorien */}
        <div className="leistungen-preview__categories">
          {kategorien.map((kat) => (
            <div className="leistungen-category" key={kat.id}>
              <div className="leistungen-category__head">
                <div className="leistungen-category__icon">{kat.icon}</div>
                <div>
                  <h3 className="leistungen-category__title">{kat.title}</h3>
                  <p className="leistungen-category__text">{kat.text}</p>
                </div>
              </div>

              <div className="leistungen-preview__grid">
                {kat.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="leistungen-preview__card"
                  >
                    <div
                      className={`leistungen-preview__icon ${item.iconClass}`}
                    >
                      {item.icon}
                    </div>
                    <h3 className="leistungen-preview__card-title">
                      {item.title}
                    </h3>
                    <p className="leistungen-preview__card-text">{item.text}</p>
                    <span className="leistungen-preview__card-link">
                      Mehr erfahren <ArrowRight size={14} />
                    </span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="leistungen-preview__cta">
          <NavLink
            to="/leistungen/hausaerztlich"
            className="leistungen-preview__cta-btn"
          >
            Alle Leistungen entdecken
            <ArrowRight size={18} />
          </NavLink>
        </div>
      </div>
    </section>
  );
}
