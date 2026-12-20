import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

// Grenzen pro Datei (das Gesamtlimit prüft später die Bewerbungs-Function)
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword", // .doc
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Methode nicht erlaubt" });
  }

  try {
    const jsonResponse = await handleUpload({
      body: req.body as HandleUploadBody,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        // Nur Uploads in den Bewerbungs-Ordner zulassen
        if (!pathname.startsWith("bewerbungen/")) {
          throw new Error("Ungültiger Pfad");
        }
        return {
          allowedContentTypes: ALLOWED_TYPES,
          maximumSizeInBytes: MAX_FILE_SIZE,
          addRandomSuffix: true,
          ttlDays: 1, // Sicherheitsnetz: Datei verfällt nach 1 Tag
        };
      },
    });

    return res.status(200).json(jsonResponse);
  } catch (error) {
    console.error("Upload-Token-Fehler:", (error as Error).message);
    return res.status(400).json({ error: "Upload nicht möglich" });
  }
}
