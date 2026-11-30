import { useEffect } from "react";

/** The site-wide title, also set in index.html for the first paint and link previews. */
export const DEFAULT_TITLE = "Joey Dodd | Art & Design";

/**
 * Sets the browser tab title to "<title> — Joey Dodd" while the page is shown,
 * and puts the default back when it unmounts. Pass null to keep the default (e.g. while loading).
 */
export function usePageTitle(title: string | null) {
  useEffect(() => {
    document.title = title ? `${title} — Joey Dodd` : DEFAULT_TITLE;
  }, [title]);
  useEffect(
    () => () => {
      document.title = DEFAULT_TITLE;
    },
    [],
  );
}
