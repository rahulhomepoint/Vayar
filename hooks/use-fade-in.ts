import { useEffect, useLayoutEffect, useRef, type RefObject } from "react"

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect

// Fades an element in whenever `key` changes, but not on the first load.
export function useFadeIn(element: RefObject<HTMLElement | null>, key: string) {
  const shown = useRef(key)
  useBeforePaint(() => {
    if (shown.current === key) return
    shown.current = key
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    element.current?.animate(
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 300, easing: "ease-out" },
    )
  }, [element, key])
}
