import type { VercelRequest, VercelResponse } from "@vercel/node";
import { del, get } from "@vercel/blob";
import { Resend } from "resend";

// ── TESTBETRIEB: später per Umgebungsvariablen auf die Praxis umstellen ──
const MAIL_TO =
  process.env.APPLY_TO_EMAIL ??
  process.env.CONTACT_TO_EMAIL ??
  "aertas90@gmail.com";
const MAIL_FROM =
  process.env.CONTACT_FROM_EMAIL ?? "Praxis-Website <onboarding@resend.dev>";

const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024; // 10 MB insgesamt
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

// Muss zu den Werten im Auswahlfeld "Ich bewerbe mich als" passen
const POSITIONS: Record<string, string> = {
  "arzt-weiterbildung": "Arzt/Ärztin in Weiterbildung (Innere Medizin)",
  mfa: "Medizinische Fachangestellte (MFA)",
  "azubi-mfa": "Auszubildende/r zur/zum MFA",
  napa: "Nichtärztliche/r Praxisassistent/-in (NäPA)",
  diabetesberater: "Diabetesberater/-in DDG",
  diabetesassistent: "Diabetesassistent/-in DDG",
  sonstiges: "Sonstiges",
};

// Fehler, die der Besucher selbst beheben kann (Status 400)
class UserError extends Error {}

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

// Dateinamen auf sichere Zeichen beschränken
const safeName = (name: string) =>
  name.replace(/[^\w.\- ()äöüÄÖÜß]/g, "_").slice(0, 100);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Methode nicht erlaubt" });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;

  // Hochgeladene Dateien (nur Pfade im Bewerbungs-Ordner zulassen)
  const rawUploads = Array.isArray(body.uploads) ? body.uploads : [];
  const uploads = rawUploads
    .map((u) => {
      const item = (u ?? {}) as Record<string, unknown>;
      return {
        pathname: clean(item.pathname, 300),
        name: clean(item.name, 200),
      };
    })
    .filter((u) => u.pathname.startsWith("bewerbungen/") && u.name);

  try {
    // Honeypot: Bots füllen das versteckte Feld "website" aus
    if (clean(body.website, 200) !== "") {
      return res.status(200).json({ ok: true });
    }

    const vorname = clean(body.vorname, 100);
    const nachname = clean(body.nachname, 100);
    const email = clean(body.email, 200);
    const telefon = clean(body.telefon, 50);
    const position = clean(body.position, 50);
    const eintrittstermin = clean(body.eintrittstermin, 100);
    const nachricht = clean(body.nachricht, 5000);

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      !vorname ||
      !nachname ||
      !emailOk ||
      !nachricht ||
      !Object.keys(POSITIONS).includes(position) ||
      body.consent !== true
    ) {
      throw new UserError("Ungültige Eingaben");
    }

    if (rawUploads.length > MAX_FILES) {
      throw new UserError("Zu viele Dateien");
    }

    // Dateien aus dem privaten Speicher holen und prüfen
    const attachments: { filename: string; content: Buffer }[] = [];
    let total = 0;

    for (const upload of uploads) {
      if (!ALLOWED_EXT.test(upload.name)) {
        throw new UserError("Dateityp nicht erlaubt");
      }

      const result = await get(upload.pathname, { access: "private" });
      if (!result || result.statusCode !== 200 || !result.stream) {
        throw new UserError("Datei nicht gefunden");
      }

      const buffer = Buffer.from(
        await new Response(result.stream).arrayBuffer(),
      );
      total += buffer.length;
      if (total > MAX_TOTAL_BYTES) {
        throw new UserError("Dateien insgesamt zu groß");
      }

      attachments.push({ filename: safeName(upload.name), content: buffer });
    }

    const positionLabel = POSITIONS[position];

    const text = [
      `Neue Bewerbung über die Website`,
      ``,
      `Position: ${positionLabel}`,
      `Name: ${vorname} ${nachname}`,
      `E-Mail: ${email}`,
      `Telefon: ${telefon || "-"}`,
      `Eintrittstermin: ${eintrittstermin || "-"}`,
      `Anhänge: ${attachments.length}`,
      ``,
      `Anschreiben / Nachricht:`,
      nachricht,
    ].join("\n");

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      subject: oneLine(`Bewerbung: ${positionLabel} – ${vorname} ${nachname}`),
      text,
      attachments,
    });

    if (error) {
      throw new Error(error.message);
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    if (err instanceof UserError) {
      return res.status(400).json({ ok: false, error: err.message });
    }
    console.error("Bewerbungs-Fehler:", (err as Error).message);
    return res.status(500).json({ ok: false, error: "Versand fehlgeschlagen" });
  } finally {
    // Immer aufräumen: Dateien nach der Verarbeitung aus dem Speicher löschen
    if (uploads.length > 0) {
      try {
        await del(uploads.map((u) => u.pathname));
      } catch (err) {
        console.error("Löschen fehlgeschlagen:", (err as Error).message);
      }
    }
  }
}
