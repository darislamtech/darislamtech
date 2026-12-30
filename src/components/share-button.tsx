"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { Ellipsis, Mail, Share2, X } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { FacebookIcon, LinkedInIcon, TelegramIcon, ThreadsIcon, WhatsAppIcon, XIcon } from "@/components/icons";
import { buttonClasses } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries";
import { shareLinks } from "@/lib/share-links";

const platforms = [
  ["whatsapp", WhatsAppIcon],
  ["telegram", TelegramIcon],
  ["facebook", FacebookIcon],
  ["x", XIcon],
  ["threads", ThreadsIcon],
  ["linkedin", LinkedInIcon],
  ["email", Mail],
] as const;

const tile =
  "group flex w-full flex-col items-center gap-2 rounded-2xl px-1 py-2 text-center text-xs font-medium text-ink-2 transition-colors hover:text-ink";
const tileIcon =
  "grid size-12 place-items-center rounded-full border border-line bg-surface-2 text-ink transition-colors group-hover:border-primary/30 group-hover:bg-primary-soft group-hover:text-primary-ink [&>svg]:size-5";

/**
 * A button that opens a small window for sharing a page: a link per platform, the device's own share sheet where the
 * browser has one (every app on a phone, Instagram and TikTok among them), and copying the address. Nothing is loaded
 * from the platforms; a link opens theirs only when it is pressed.
 */
export function ShareButton({
  url,
  title,
  shareText,
  label,
  text,
}: {
  url: string;
  title: string;
  shareText: string;
  label: string;
  text: Dictionary["share"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  // Known in the browser only, so it is read when the window opens.
  const [hasDeviceShare, setHasDeviceShare] = useState(false);
  const links = shareLinks({ url, title, text: shareText });

  // Next keeps a page the visitor left in the document, hidden: close the window on leaving, or it comes back open but
  // no longer on top, and can't be opened again.
  useLayoutEffect(() => {
    const node = dialog.current;
    return () => node?.close();
  }, []);

  function open() {
    setHasDeviceShare(typeof navigator.share === "function");
    dialog.current?.showModal();
  }

  async function shareWithDevice() {
    try {
      await navigator.share({ title, text: shareText, url });
      dialog.current?.close();
    } catch {
      // Closed without choosing an app, or refused by the browser; the other ways are still in the window.
    }
  }

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className={buttonClasses({ variant: "secondary" })}>
        <Share2 aria-hidden="true" className="size-4" />
        {label}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={headingId}
        // The window's padding is on the inner box, so a press on the dialog itself is a press outside it.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-line bg-surface p-0 text-ink shadow-lift backdrop:bg-black/50"
      >
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id={headingId} className="font-display text-xl font-semibold">
              {label}
            </h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={text.close}
              className="grid size-11 shrink-0 place-items-center rounded-full text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <ul className="grid grid-cols-4 gap-x-1 gap-y-3">
            {platforms.map(([name, Icon]) => (
              <li key={name}>
                <a
                  href={links[name]}
                  // An email link opens the mail app, so it needs no new tab.
                  {...(name !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
                  className={tile}
                >
                  <span className={tileIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                  {text[name]}
                </a>
              </li>
            ))}
            {hasDeviceShare && (
              <li>
                <button type="button" onClick={shareWithDevice} className={tile}>
                  <span className={tileIcon}>
                    <Ellipsis aria-hidden="true" />
                  </span>
                  {text.more}
                </button>
              </li>
            )}
          </ul>

          <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface-2 p-2 ps-4">
            <p dir="ltr" className="min-w-0 flex-1 truncate text-start text-sm text-ink-2">
              {url.replace("https://", "")}
            </p>
            <CopyButton value={url} label={text.copy} copiedLabel={text.copied} />
          </div>
          <p className="text-sm leading-relaxed text-muted">{text.note}</p>
        </div>
      </dialog>
    </>
  );
}
