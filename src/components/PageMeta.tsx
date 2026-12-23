// === MARKER: PAGEMETA-KOMPONENTE ===
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageMeta } from "../config/pageMeta";

// Setzt bei jedem Seitenwechsel Titel und Beschreibung der Seite
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = getPageMeta(pathname);
    document.title = title;

    // Meta-Beschreibung suchen, bei Bedarf neu anlegen
    let tag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "description";
      document.head.appendChild(tag);
    }
    tag.content = description;
  }, [pathname]);

  return null;
}
