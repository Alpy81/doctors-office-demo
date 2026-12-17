import { NavLink } from "react-router-dom";
import { CalendarCheck } from "lucide-react";

export default function SchulungCtaCard() {
  return (
    <div className="leistung-sidebar__card leistung-sidebar__card--cta">
      <h3 className="leistung-sidebar__title">Interesse an einer Schulung?</h3>
      <p className="leistung-sidebar__text">
        Wir beraten Sie gerne persönlich und finden gemeinsam das passende
        Schulungsangebot. Vereinbaren Sie einfach einen Termin — wir freuen uns
        darauf, Sie auf Ihrem Weg zu begleiten.
      </p>
      <NavLink to="/kontakt" className="leistung-sidebar__btn">
        <CalendarCheck size={17} />
        Jetzt Termin buchen
      </NavLink>
    </div>
  );
}
