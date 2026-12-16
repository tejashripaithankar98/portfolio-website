"use client";

import { Mascot } from "page-mascot";

/**
 * A cat in the corner that watches the mouse. It needs a mouse to follow and
 * room beside the content, so phones and small screens don't show or load it.
 */
export function CatMascot() {
  return (
    <div className="fixed right-3 bottom-2 z-30 hidden xl:pointer-fine:block">
      <Mascot
        directions="/mascots/cat-directions.webp"
        reactions="/mascots/cat-reactions.webp"
        label="cat"
        size={112}
      />
    </div>
  );
}
