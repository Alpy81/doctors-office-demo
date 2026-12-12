import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CookieBanner from "./components/CookieBanner/CookieBanner";
import VacationPopup from "./components/VacationPopup/VacationPopup";
import { ANNOUNCEMENTS } from "./config/announcements";
import Home from "./pages/Home";
import Hausaerztlich from "./pages/Leistungen/Hausaerztlich";
import Internistisch from "./pages/Leistungen/Internistisch";
import Diabetologie from "./pages/Leistungen/Diabetologie";
import Leistungsspektrum from "./pages/Leistungen/Leistungsspektrum";
import Vorsorge from "./pages/Leistungen/Vorsorge";
import Impfungen from "./pages/Leistungen/Impfungen";
import Psychosomatik from "./pages/Leistungen/Psychosomatik";
import DMP from "./pages/Leistungen/DMP";
import DMPDiabetologie from "./pages/Leistungen/DMPDiabetologie";
import Adipositas from "./pages/Leistungen/Adipositas";
import Hypertonie from "./pages/Leistungen/Hypertonie";
import IGeL from "./pages/Leistungen/IGeL";
import Vita from "./pages/Vita/Vita";
import Praxis from "./pages/Praxis/Praxis";
import Kontakt from "./pages/Kontakt/Kontakt";
import Karriere from "./pages/Karriere/Karriere";
import SchulungenDiabetes from "./pages/Leistungen/SchulungenDiabetes";
import SchulungenHypertonie from "./pages/Leistungen/SchulungenHypertonie";
import SchulungenAsthma from "./pages/Leistungen/SchulungenAsthma";
import SchulungenHerzinsuffizienz from "./pages/Leistungen/SchulungenHerzinsuffizienz";
import Bewerbung from "./pages/Karriere/Bewerbung";
import AGB from "./pages/Legal/AGB";
import Impressum from "./pages/Legal/Impressum";
import Datenschutz from "./pages/Legal/Datenschutz";

function App() {
  const [cookieAccepted, setCookieAccepted] = useState<boolean | null>(() => {
    const saved = localStorage.getItem("cookieConsent");
    return saved ? true : null;
  });

  const [showVacation, setShowVacation] = useState(() => {
    const saved = localStorage.getItem("cookieConsent");
    const vacationSeen = sessionStorage.getItem("vacationSeen");
    return saved && ANNOUNCEMENTS.vacation.active && !vacationSeen;
  });

  const handleCookieAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setCookieAccepted(true);
    if (ANNOUNCEMENTS.vacation.active) {
      setTimeout(() => setShowVacation(true), 400);
    }
  };

  const handleCookieDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setCookieAccepted(false);
    if (ANNOUNCEMENTS.vacation.active) {
      setTimeout(() => setShowVacation(true), 400);
    }
  };

  const handleVacationClose = () => {
    setShowVacation(false);
    sessionStorage.setItem("vacationSeen", "true");
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leistungen/hausaerztlich" element={<Hausaerztlich />} />
        <Route path="/leistungen/internistisch" element={<Internistisch />} />
        <Route path="/leistungen/diabetologie" element={<Diabetologie />} />
        <Route
          path="/leistungen/schulungen-diabetes"
          element={<SchulungenDiabetes />}
        />
        <Route
          path="/leistungen/schulungen-hypertonie"
          element={<SchulungenHypertonie />}
        />
        <Route
          path="/leistungen/schulungen-asthma"
          element={<SchulungenAsthma />}
        />
        <Route
          path="/leistungen/schulungen-herzinsuffizienz"
          element={<SchulungenHerzinsuffizienz />}
        />
        <Route path="/leistungen/vorsorge" element={<Vorsorge />} />
        <Route path="/leistungen/impfungen" element={<Impfungen />} />
        <Route path="/leistungen/psychosomatik" element={<Psychosomatik />} />
        <Route path="/leistungen/dmp" element={<DMP />} />
        <Route
          path="/leistungen/diabetologie/dmp"
          element={<DMPDiabetologie />}
        />
        <Route
          path="/leistungen/diabetologie/leistungsspektrum"
          element={<Leistungsspektrum />}
        />
        <Route path="/leistungen/adipositas" element={<Adipositas />} />
        <Route path="/leistungen/hypertonie" element={<Hypertonie />} />
        <Route path="/leistungen/igel" element={<IGeL />} />
        <Route path="/vita" element={<Vita />} />
        <Route path="/praxis" element={<Praxis />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/karriere" element={<Karriere />} />
        <Route path="/karriere/bewerbung" element={<Bewerbung />} />
        <Route path="/agb" element={<AGB />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
      </Routes>
      <Footer />

      {/* Cookie Banner */}
      {cookieAccepted === null && (
        <CookieBanner
          onAccept={handleCookieAccept}
          onDecline={handleCookieDecline}
        />
      )}

      {/* Vacation Popup */}
      {showVacation && <VacationPopup onClose={handleVacationClose} />}
    </BrowserRouter>
  );
}

export default App;
