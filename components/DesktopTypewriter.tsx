"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const quote =
  "Technology is an ongoing experiment. Every system we build teaches us something about the problem, the tools we use, and the possibilities we haven't considered yet.";

const storageKey = "mohit-desktop-typewriter-v1";
const characters = Array.from(quote);

export default function DesktopTypewriter() {
  const isHomepage = usePathname() === "/";
  const shouldAnimate = useRef<boolean | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!isHomepage) {
      // App entry before the first homepage visit must leave the animation available.
      if (shouldAnimate.current !== null) {
        shouldAnimate.current = false;
        setVisibleCount(characters.length);
      }
      return;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Keep the first-visit decision through Strict Mode's effect replay.
    if (shouldAnimate.current === null) {
      try {
        const seen = window.localStorage.getItem(storageKey) === "started";
        if (!seen) window.localStorage.setItem(storageKey, "started");
        shouldAnimate.current = !seen && !motion.matches;
      } catch {
        // Show the full note when a once-per-browser animation cannot be recorded.
        shouldAnimate.current = false;
      }
    }

    if (!shouldAnimate.current || motion.matches) {
      setVisibleCount(characters.length);
      return;
    }

    let delayTimer: ReturnType<typeof setTimeout> | undefined;
    let typeTimer: ReturnType<typeof setInterval> | undefined;
    let revealed = 0;
    const screenContent = document.querySelector(".crt-content");
    const readyObserver = new MutationObserver(startWhenReady);

    function stopTyping() {
      readyObserver.disconnect();
      clearTimeout(delayTimer);
      clearInterval(typeTimer);
    }

    function revealCharacter() {
      revealed += 1;
      setVisibleCount(revealed);
      if (revealed === characters.length) stopTyping();
    }

    function startWhenReady() {
      if (screenContent?.hasAttribute("inert")) return;
      readyObserver.disconnect();
      delayTimer = setTimeout(() => {
        revealCharacter();
        typeTimer = setInterval(revealCharacter, 35);
      }, 350);
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      if (!event.matches) return;
      stopTyping();
      setVisibleCount(characters.length);
    }

    if (screenContent?.hasAttribute("inert")) {
      readyObserver.observe(screenContent, { attributes: true, attributeFilter: ["inert"] });
    } else {
      startWhenReady();
    }
    motion.addEventListener("change", handleMotionChange);

    return () => {
      stopTyping();
      motion.removeEventListener("change", handleMotionChange);
    };
  }, [isHomepage]);

  const count = isHomepage ? visibleCount : characters.length;
  const cursorIndex = count < characters.length ? quote.slice(0, count).trimEnd().length - 1 : -1;

  return (
    <p className="desktop-typewriter">
      <span className="sr-only">{quote}</span>
      <span aria-hidden="true">
        {characters.map((character, index) => (
          <span
            key={index}
            className={index >= count ? "desktop-typewriter-hidden" : index === cursorIndex ? "desktop-typewriter-cursor" : undefined}
          >
            {character}
          </span>
        ))}
      </span>
    </p>
  );
}
