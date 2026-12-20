import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";

// ── TESTBETRIEB: später per Umgebungsvariablen auf die Praxis umstellen ──
const MAIL_TO = process.env.CONTACT_TO_EMAIL ?? "aertas90@gmail.com";
const MAIL_FROM =
  process.env.CONTACT_FROM_EMAIL ?? "Praxis-Website <onboarding@resend.dev>";

// Text bereinigen und auf maximale Länge kürzen
const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

// Zeilenumbrüche entfernen (Schutz vor Header-Injection im Betreff)
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Methode nicht erlaubt" });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;

  // Honeypot: Bots füllen das versteckte Feld "website" aus
  if (clean(body.website, 200) !== "") {
    return res.status(200).json({ ok: true });
  }

  const vorname = clean(body.vorname, 100);
  const nachname = clean(body.nachname, 100);
  const email = clean(body.email, 200);
  const telefon = clean(body.telefon, 50);
  const anliegen = clean(body.anliegen, 100);
  const nachricht = clean(body.nachricht, 5000);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !vorname ||
    !nachname ||
    !emailOk ||
    !nachricht ||
    body.consent !== true
  ) {
    return res.status(400).json({ ok: false, error: "Ungültige Eingaben" });
  }

  const text = [
    `Neue Nachricht über das Kontaktformular`,
    ``,
    `Name: ${vorname} ${nachname}`,
    `E-Mail: ${email}`,
    `Telefon: ${telefon || "-"}`,
    `Anliegen: ${anliegen || "-"}`,
    ``,
    `Nachricht:`,
    nachricht,
  ].join("\n");

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      subject: oneLine(`Kontaktformular: ${vorname} ${nachname}`),
      text,
    });

    if (error) {
      console.error("Resend-Fehler:", error.message);
      return res
        .status(502)
        .json({ ok: false, error: "Versand fehlgeschlagen" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Unerwarteter Fehler:", err);
    return res.status(500).json({ ok: false, error: "Serverfehler" });
  }
}
