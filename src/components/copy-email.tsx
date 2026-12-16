"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

const labels = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn't copy",
};

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(id);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const Icon = state === "copied" ? CheckIcon : CopyIcon;
  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="btn btn-primary flex min-h-12 min-w-40 cursor-pointer items-center justify-center gap-2 rounded-md bg-accent px-5 font-semibold text-on-accent"
      >
        {/* The key restarts the pop when the icon changes to a check mark. */}
        <Icon key={state} className="btn-pop size-5" />
        {labels[state]}
      </button>
      <span role="status" className="sr-only">
        {state !== "idle" && labels[state]}
      </span>
    </>
  );
}
