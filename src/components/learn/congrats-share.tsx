"use client";

import { Download } from "lucide-react";
import { logoPaths, logoViewBox } from "@/components/brand";
import { CopyButton } from "@/components/copy-button";
import { FacebookIcon, XIcon } from "@/components/icons";
import { buttonClasses } from "@/components/ui";

type Card = { heading: string; name: string; line: string; date: string; site: string; brand: string };

const WIDTH = 1200;
const HEIGHT = 630;

/** A theme color from the page's CSS tokens (globals.css), so the image matches the theme the visitor sees. */
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/**
 * Draws the congratulation as a 1200×630 picture in the browser (which shapes Arabic text correctly) and downloads it.
 */
function downloadImage(card: Card, rtl: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) return;
  const font = getComputedStyle(document.body).fontFamily;

  context.fillStyle = token("--paper");
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.fillStyle = token("--surface");
  context.beginPath();
  context.roundRect(48, 48, WIDTH - 96, HEIGHT - 96, 40);
  context.fill();

  // The logo, from the same paths as the site header, at the top.
  const [x0, y0, w, h] = logoViewBox.split(" ").map(Number);
  const scale = 90 / h;
  context.save();
  context.translate(WIDTH / 2 - (w * scale) / 2, 80);
  context.scale(scale, scale);
  context.translate(-x0, -y0);
  for (const [path, color] of [
    [logoPaths.light, "--logo"],
    [logoPaths.deep, "--logo-deep"],
    [logoPaths.door, "--logo-accent"],
  ] as const) {
    context.fillStyle = token(color);
    context.fill(new Path2D(path));
  }
  context.restore();

  context.direction = rtl ? "rtl" : "ltr";
  context.textAlign = "center";
  const lines: [string, string, string][] = [
    [card.heading, "bold 40px", "--primary"],
    [card.name, "bold 64px", "--ink"],
    [card.line, "500 32px", "--ink-2"],
    [card.date, "26px", "--muted"],
    [`${card.brand} · ${card.site}`, "600 26px", "--primary"],
  ];
  const tops = [240, 330, 410, 465, 535];
  lines.forEach(([text, weight, color], index) => {
    context.font = `${weight} ${font}`;
    context.fillStyle = token(color);
    context.fillText(text, WIDTH / 2, tops[index], WIDTH - 180);
  });

  const link = document.createElement("a");
  link.download = "darislamtech-congrats.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/** Sharing a congratulation: WhatsApp, Facebook and X links, copying the link, and the picture to download. */
export function CongratsShare({
  url,
  shareText,
  card,
  rtl,
  text,
}: {
  url: string;
  shareText: string;
  card: Card;
  rtl: boolean;
  text: { share: string; whatsapp: string; facebook: string; x: string; copy: string; copied: string; image: string };
}) {
  const links = [
    { label: text.whatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${url}`)}`, icon: null },
    {
      label: text.facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      icon: FacebookIcon,
    },
    {
      label: text.x,
      href: `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`,
      icon: XIcon,
    },
  ];

  return (
    <section aria-label={text.share} className="space-y-4">
      <h2 className="font-display text-lg font-semibold text-ink">{text.share}</h2>
      <div className="flex flex-wrap items-center gap-3">
        {links.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "secondary" })}>
            {Icon && <Icon className="size-4" />}
            {label}
          </a>
        ))}
        <CopyButton value={url} label={text.copy} copiedLabel={text.copied} />
      </div>
      <button type="button" onClick={() => downloadImage(card, rtl)} className={buttonClasses()}>
        <Download aria-hidden="true" className="size-4" />
        {text.image}
      </button>
    </section>
  );
}
