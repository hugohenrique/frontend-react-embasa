import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const consulta = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

function assinar(avisar: () => void) {
  const mql = window.matchMedia(consulta);
  mql.addEventListener("change", avisar);
  return () => mql.removeEventListener("change", avisar);
}

function lerSeMobile() {
  return window.matchMedia(consulta).matches;
}

export function useIsMobile() {
  return React.useSyncExternalStore(assinar, lerSeMobile);
}
