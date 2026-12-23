// The site's emails (confirming an email address, setting a password, telling an inbox it already has an account), sent through Resend's API from
// no-reply@darislamtech.com. Server only: RESEND_API_KEY is a secret. Without the key (local development) the email is
// not sent and its link is printed to the dev server's console instead; in production a missing key is an error.
import "server-only";

type Email = { to: string; subject: string; text: string; html: string };

const FROM = process.env.EMAIL_FROM ?? "دار الإسلام والتقنية <no-reply@darislamtech.com>";

export async function sendEmail(email: Email): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV === "production") throw new Error("RESEND_API_KEY is not set");
    console.info(`[email not sent: no RESEND_API_KEY] ${email.subject}\n${email.text}`);
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [email.to], subject: email.subject, text: email.text, html: email.html }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Resend refused the email (${response.status})`);
}

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Email clients can't read the site's CSS tokens, so the colors below are written out: the light theme's ink,
// gold button and line (src/app/globals.css).

/**
 * An email with one button, in Arabic then English (we don't know the reader's language when Better Auth sends it).
 * `lines` are plain text; `url` is the button's link.
 */
export function actionEmail({
  to,
  subject,
  ar,
  en,
  url,
}: {
  to: string;
  subject: string;
  ar: { lines: string[]; button: string };
  en: { lines: string[]; button: string };
  url: string;
}): Email {
  const block = (lang: "ar" | "en", part: { lines: string[]; button: string }) =>
    `<div dir="${lang === "ar" ? "rtl" : "ltr"}" lang="${lang}" style="font-family:Tahoma,Arial,sans-serif;font-size:16px;line-height:1.7;color:#29292b;text-align:${lang === "ar" ? "right" : "left"}">` +
    part.lines.map((line) => `<p style="margin:0 0 12px">${escape(line)}</p>`).join("") +
    `<p style="margin:20px 0"><a href="${escape(url)}" style="background:#dda853;color:#29292b;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold;display:inline-block">${escape(part.button)}</a></p>` +
    `</div>`;
  return {
    to,
    subject,
    text: [...ar.lines, `${ar.button}: ${url}`, "", ...en.lines, `${en.button}: ${url}`].join("\n"),
    html:
      `<div style="max-width:560px;margin:0 auto;padding:24px">` +
      block("ar", ar) +
      `<hr style="border:none;border-top:1px solid #e9e5dd;margin:24px 0">` +
      block("en", en) +
      `</div>`,
  };
}
