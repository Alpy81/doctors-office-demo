// === MARKER: PAGEMETA-KOMPONENTE ===
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageTitle } from "../config/pageMeta";

// Setzt bei jedem Seitenwechsel den passenden Titel im Browser-Tab
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = getPageTitle(pathname);
  }, [pathname]);

  return null;
}
