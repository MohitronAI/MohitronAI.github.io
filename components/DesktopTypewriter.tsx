"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const messages = [
  "Technology is an ongoing experiment. Every system we build teaches us something about the problem, the tools we use, and the possibilities we haven't considered yet.",
  "Focused on AI/ML application development and backend engineering, building practical software that connects intelligent capabilities with reliable systems.",
] as const;

const storageKey = "mohit-desktop-intro-rotation-v1";

function readPreviousIndex(): number | null {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored === "0" || stored === "1" ? Number(stored) : null;
  } catch {
    return null;
  }
}

function saveIndex(index: number) {
  try {
    window.localStorage.setItem(storageKey, String(index));
  } catch {
    // The selected message still displays for this visit when storage is unavailable.
  }
}

export default function DesktopTypewriter() {
  const selectedRef = useRef(false);
  const [index, setIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  const note = index === null ? "" : messages[index];
  const characters = Array.from(note);

  // Pick one of the two messages once per page load; refresh alternates between them.
  useEffect(() => {
    if (selectedRef.current) return;
    selectedRef.current = true;

    const previous = readPreviousIndex();
    const next = previous === 0 ? 1 : 0;
    saveIndex(next);
    setVisibleCount(0);
    setIndex(next);
  }, []);

  // Type the selected message; reduced motion reveals it immediately.
  useEffect(() => {
    if (index === null) return;

    const characters = Array.from(messages[index]);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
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
  }, [index]);

  const count = visibleCount;

  return (
    <p className="desktop-typewriter">
      <span className="sr-only">{note}</span>
      <span aria-hidden="true">
        {characters.map((character, position) => (
          <Fragment key={position}>
            {position === count && <span className="desktop-typewriter-cursor" />}
            <span className={position >= count ? "desktop-typewriter-hidden" : undefined}>
              {character}
            </span>
          </Fragment>
        ))}
        {count >= characters.length && <span className="desktop-typewriter-cursor" />}
      </span>
    </p>
  );
}
