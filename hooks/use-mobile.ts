import * as React from "react"

const MOBILE_BREAKPOINT = 768

// useSyncExternalStore subscribes to the media query without calling setState inside an effect
// (the original shadcn version triggered the react-hooks/set-state-in-effect lint error).
function subscribe(onChange: () => void) {
  const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
  mql.addEventListener("change", onChange)
  return () => mql.removeEventListener("change", onChange)
}

export function useIsMobile() {
  return React.useSyncExternalStore(
    subscribe,
    () => window.innerWidth < MOBILE_BREAKPOINT,
    () => false
  )
}
