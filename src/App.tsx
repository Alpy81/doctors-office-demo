import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageMeta from "./components/PageMeta";
import VacationPopup from "./components/VacationPopup/VacationPopup";
import WelcomeSplash from "./components/WelcomeSplash/WelcomeSplash";
import { ANNOUNCEMENTS } from "./config/announcements";
import Home from "./pages/Home";

// === MARKER: APP-LAZY-SEITEN ===
// Alle Seiten außer der Startseite werden erst beim Aufruf geladen
const Hausaerztlich = lazy(() => import("./pages/Leistungen/Hausaerztlich"));
const Internistisch = lazy(() => import("./pages/Leistungen/Internistisch"));
const Diabetologie = lazy(() => import("./pages/Leistungen/Diabetologie"));
const Leistungsspektrum = lazy(
  () => import("./pages/Leistungen/Leistungsspektrum"),
);
const Vorsorge = lazy(() => import("./pages/Leistungen/Vorsorge"));
const Impfungen = lazy(() => import("./pages/Leistungen/Impfungen"));
const Psychosomatik = lazy(() => import("./pages/Leistungen/Psychosomatik"));
const DMPDiabetologie = lazy(
  () => import("./pages/Leistungen/DMPDiabetologie"),
);
const Adipositas = lazy(() => import("./pages/Leistungen/Adipositas"));
const Hypertonie = lazy(() => import("./pages/Leistungen/Hypertonie"));
const IGeL = lazy(() => import("./pages/Leistungen/IGeL"));
const Vita = lazy(() => import("./pages/Vita/Vita"));
const Praxis = lazy(() => import("./pages/Praxis/Praxis"));
const Kontakt = lazy(() => import("./pages/Kontakt/Kontakt"));
const Karriere = lazy(() => import("./pages/Karriere/Karriere"));
const SchulungenDiabetes = lazy(
  () => import("./pages/Leistungen/SchulungenDiabetes"),
);
const SchulungenHypertonie = lazy(
  () => import("./pages/Leistungen/SchulungenHypertonie"),
);
const SchulungenAsthma = lazy(
  () => import("./pages/Leistungen/SchulungenAsthma"),
);
const SchulungenHerzinsuffizienz = lazy(
  () => import("./pages/Leistungen/SchulungenHerzinsuffizienz"),
);
const Bewerbung = lazy(() => import("./pages/Karriere/Bewerbung"));
const AGB = lazy(() => import("./pages/Legal/AGB"));
const Impressum = lazy(() => import("./pages/Legal/Impressum"));
const Datenschutz = lazy(() => import("./pages/Legal/Datenschutz"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

function App() {
  // === MARKER: APP-WELCOME-STATE ===
  // Willkommens-Splash: einmal pro Sitzung, vor dem Urlaubshinweis
  const [showWelcome, setShowWelcome] = useState(() => {
    return !sessionStorage.getItem("welcomeSeen");
  });

  const handleWelcomeClose = () => {
    setShowWelcome(false);
    sessionStorage.setItem("welcomeSeen", "true");
  };

  // Urlaubs-Popup: einmal pro Sitzung, direkt beim ersten Aufruf
  const [showVacation, setShowVacation] = useState(() => {
    const vacationSeen = sessionStorage.getItem("vacationSeen");
    return ANNOUNCEMENTS.vacation.active && !vacationSeen;
  });

  const handleVacationClose = () => {
    setShowVacation(false);
    sessionStorage.setItem("vacationSeen", "true");
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMeta />
      <Navbar />
      {/* === MARKER: APP-SUSPENSE === */}
      {/* Platzhalterfläche, solange eine Seite nachgeladen wird (Footer springt nicht) */}
      <Suspense fallback={<div style={{ minHeight: "70vh" }} />}>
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
          <Route path="/leistungen/dmp" element={<DMPDiabetologie />} />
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
          {/* === MARKER: APP-ROUTE-404 === */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />

      {/* === MARKER: APP-WELCOME-RENDER === */}
      {showWelcome && <WelcomeSplash onClose={handleWelcomeClose} />}

      {/* Vacation Popup: erst nach dem Willkommens-Splash */}
      {!showWelcome && showVacation && (
        <VacationPopup onClose={handleVacationClose} />
      )}
    </BrowserRouter>
  );
}

export default App;
