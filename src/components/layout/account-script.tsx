"use client";

import { REMEMBERED_ACCOUNT_KEY } from "./remembered-account";

// Marks <html data-account> and hands the remembered name to CSS before the first paint, so a signed-in learner never
// sees «تسجيل الدخول» first (account-link.tsx draws it). Same pattern as theme/theme-script.tsx, which explains the type.
const script = `(function(){try{var a=JSON.parse(localStorage.getItem("${REMEMBERED_ACCOUNT_KEY}"));if(a&&typeof a.name==="string"&&a.until>Date.now()){var d=document.documentElement;d.style.setProperty("--account-name",JSON.stringify(a.name));d.dataset.account=""}}catch(e){}})()`;

export function AccountScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
