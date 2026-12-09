import * as React from "react";

const MOBILE_BREAKPOINT = 768;

const query = `(max-witdh: ${MOBILE_BREAKPOINT - 1}px)`;

function assinar(avisar: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", avisar);
  return () => mql.removeEventListener("change", avisar);
}

function lerSeMobile() {
  return window.matchMedia(query).matches;
}

export function useIsMobile() {
  return React.useSyncExternalStore(assinar, lerSeMobile);
}
