"use client";

import {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
  createElement,
  type ElementType,
  type HTMLAttributes,
} from "react";
import { gsap } from "gsap";

interface TextTypeProps extends HTMLAttributes<HTMLElement> {
  text: string | string[];
  as?: ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorCharacter?: string;
  cursorClassName?: string;
  cursorBlinkDuration?: number;
  textColors?: string[];
  variableSpeed?: { min: number; max: number };
  onSentenceComplete?: (text: string, index: number) => void;
  startOnVisible?: boolean;
  reverseMode?: boolean;
  // Legacy prop aliases (ignored — kept for prop compat)
  texts?: string[];
  variableSpeedEnabled?: boolean;
  variableSpeedMin?: number;
  variableSpeedMax?: number;
}

const TextType = ({
  text,
  as: Component = "div",
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = "",
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = "|",
  cursorClassName = "",
  cursorBlinkDuration = 0.5,
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  // Consume legacy props so they don't land on the DOM element
  texts: _texts,
  variableSpeedEnabled: _vse,
  variableSpeedMin: _vsMin,
  variableSpeedMax: _vsMax,
  ...rest
}: TextTypeProps) => {
  // ── State consolidated into a single object to avoid cascading renders
  const [state, setState] = useState({
    displayedText: "",
    charIndex: 0,
    isDeleting: false,
    textIndex: 0,
  });
  const [isVisible, setIsVisible] = useState(!startOnVisible);

  const cursorRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  // Stable ref to avoid effect deps changing on re-renders
  const stateRef = useRef(state);
  stateRef.current = state;

  const textArray = useMemo(
    () => (Array.isArray(text) ? text : [text]),
    [text]
  );

  // GSAP cursor blink — run once
  useEffect(() => {
    if (!showCursor || !cursorRef.current) return;
    const tween = gsap.to(cursorRef.current, {
      opacity: 0,
      duration: cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
    return () => { tween.kill(); };
  }, [showCursor, cursorBlinkDuration]);

  // IntersectionObserver for startOnVisible
  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [startOnVisible]);

  // Variable speed helper — stable reference
  const getSpeed = useCallback((): number => {
    if (!variableSpeed) return typingSpeed;
    return Math.random() * (variableSpeed.max - variableSpeed.min) + variableSpeed.min;
  }, [variableSpeed, typingSpeed]);

  // Core typing loop
  useEffect(() => {
    if (!isVisible) return;

    const { displayedText, charIndex, isDeleting, textIndex } = stateRef.current;
    const currentText = textArray[textIndex];
    const processed = reverseMode
      ? currentText.split("").reverse().join("")
      : currentText;

    let delay: number;

    if (isDeleting) {
      if (displayedText === "") {
        if (!loop && textIndex === textArray.length - 1) return;
        onSentenceComplete?.(textArray[textIndex], textIndex);
        const next = (textIndex + 1) % textArray.length;
        const t = setTimeout(() => {
          setState({ displayedText: "", charIndex: 0, isDeleting: false, textIndex: next });
        }, pauseDuration);
        return () => clearTimeout(t);
      }
      delay = deletingSpeed;
      const t = setTimeout(() => {
        setState((s) => ({ ...s, displayedText: s.displayedText.slice(0, -1) }));
      }, delay);
      return () => clearTimeout(t);
    }

    if (charIndex < processed.length) {
      delay = variableSpeed ? getSpeed() : typingSpeed;
      if (charIndex === 0 && displayedText === "") delay += initialDelay;
      const t = setTimeout(() => {
        setState((s) => ({
          ...s,
          displayedText: s.displayedText + processed[s.charIndex],
          charIndex: s.charIndex + 1,
        }));
      }, delay);
      return () => clearTimeout(t);
    }

    // Finished typing current string
    if (!loop && textIndex === textArray.length - 1) return;
    const t = setTimeout(() => {
      setState((s) => ({ ...s, isDeleting: true }));
    }, pauseDuration);
    return () => clearTimeout(t);
  }, [
    state,
    isVisible,
    textArray,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    loop,
    initialDelay,
    reverseMode,
    variableSpeed,
    getSpeed,
    onSentenceComplete,
  ]);

  const shouldHideCursor =
    hideCursorWhileTyping &&
    (state.charIndex < textArray[state.textIndex]?.length || state.isDeleting);

  const currentColor = textColors.length > 0
    ? textColors[state.textIndex % textColors.length]
    : undefined;

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `inline-block whitespace-pre-wrap tracking-tight ${className}`,
      ...rest,
    },
    <span className="inline" style={currentColor ? { color: currentColor } : undefined}>
      {state.displayedText}
    </span>,
    showCursor && (
      <span
        ref={cursorRef}
        className={`ml-1 inline-block opacity-100 ${shouldHideCursor ? "hidden" : ""} ${cursorClassName}`}
        aria-hidden="true"
      >
        {cursorCharacter}
      </span>
    )
  );
};

export default TextType;