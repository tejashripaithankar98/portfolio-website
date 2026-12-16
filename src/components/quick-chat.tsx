"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";
import photo from "@/data/tejashri-paithankar.jpg";
import { MailIcon } from "./icons";

const bubble = "w-fit max-w-[85%] rounded-2xl px-4 py-2.5";
const herBubble = `${bubble} rounded-bl-sm bg-accent-soft`;

/**
 * A scripted chat: picking a reply shows an answer and an email button with
 * the subject filled in. Nothing is sent from the page.
 */
export function QuickChat() {
  const { greeting, question, replies } = profile.contact.chat;
  const [picked, setPicked] = useState<number | null>(null);
  const reply = picked === null ? null : replies[picked];

  return (
    <div
      data-reveal
      className="rounded-3xl border border-line bg-surface p-5 sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3 border-b border-line pb-4">
        <Image
          src={photo}
          alt=""
          sizes="48px"
          className="size-12 rounded-full object-cover object-[50%_5%]"
        />
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-muted">{profile.role}</p>
        </div>
      </div>

      {/* Tall enough for the longest exchange, so the buttons don't move. */}
      <div
        aria-live="polite"
        className="flex min-h-72 flex-col items-start gap-2.5 sm:min-h-62"
      >
        {!reply && <p className={herBubble}>{greeting}</p>}
        <p className={herBubble}>{question}</p>
        {reply && (
          <div key={picked} className="contents">
            <p
              className={`chat-pop ${bubble} self-end rounded-br-sm bg-accent text-on-accent`}
            >
              {reply.label}
            </p>
            <p className={`chat-pop ${herBubble} [animation-delay:400ms]`}>
              {reply.answer}
            </p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(reply.subject)}`}
              className="chat-pop btn btn-primary flex min-h-12 items-center gap-2.5 rounded-md bg-accent px-5 font-semibold text-on-accent [animation-delay:650ms]"
            >
              <MailIcon className="btn-pop size-5" />
              Email me
            </a>
          </div>
        )}
      </div>

      <div
        role="group"
        aria-label="Choose a reply"
        className="mt-5 flex flex-wrap gap-2"
      >
        {replies.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={`btn min-h-11 cursor-pointer rounded-full border border-accent px-4 font-medium ${
              picked === i ? "bg-accent-soft text-ink" : "text-accent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
