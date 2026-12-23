"use client";

import { createContext, useContext } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

const ErrorTextContext = createContext<Dictionary["error"] | null>(null);

/**
 * The error page's texts in the page's language. An error page (app/[lang]/error.tsx) is a Client Component with no
 * props from the server, so the layout hands it these through context, and the texts stay in the dictionaries.
 */
export function ErrorTextProvider({ text, children }: { text: Dictionary["error"]; children: React.ReactNode }) {
  return <ErrorTextContext value={text}>{children}</ErrorTextContext>;
}

export function useErrorText(): Dictionary["error"] | null {
  return useContext(ErrorTextContext);
}
