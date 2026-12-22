"use client";

import { useState } from "react";
import { startExam } from "@/lib/learning/actions";
import { buttonClasses } from "@/components/ui";

/** Starts the final exam; the server checks the learner may, picks the questions, and refreshes into the exam. */
export function StartExamButton({ series, text }: { series: string; text: { start: string; starting: string; error: string } }) {
  const [state, setState] = useState<"idle" | "pending" | "error">("idle");

  async function start() {
    setState("pending");
    const result = await startExam(series).catch(() => ({ ok: false, error: "failed" }) as const);
    if (!result.ok) setState("error");
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={start} disabled={state === "pending"} className={buttonClasses({ size: "lg" })}>
        {state === "pending" ? text.starting : text.start}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-danger-ink">
          {text.error}
        </p>
      )}
    </div>
  );
}
