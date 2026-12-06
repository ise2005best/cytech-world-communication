"use client";

import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { VisualEditing } from "next-sanity/visual-editing";

/**
 * Rendered only in draft mode. Adds the click-to-edit overlays for the
 * Presentation tool and reloads the page's content as editors type. Outside
 * the Studio, shows a button to leave draft mode.
 */
const noopSubscribe = () => () => {};

const DraftModeTools = () => {
  const router = useRouter();
  // The Presentation tool shows the site in an iframe (or a popup).
  const isInStudio = useSyncExternalStore(
    noopSubscribe,
    () => window !== window.parent || Boolean(window.opener),
    () => true,
  );

  return (
    <>
      <VisualEditing
        refresh={() => {
          router.refresh();
          return new Promise((resolve) => setTimeout(resolve, 1000));
        }}
      />
      {!isInStudio && (
        <a
          href="/api/draft-mode/disable"
          className="fixed bottom-4 right-4 z-[60] rounded-4xl bg-white px-4 py-2 font-secondary text-xs uppercase text-black shadow-lg"
        >
          Exit preview
        </a>
      )}
    </>
  );
};

export default DraftModeTools;
