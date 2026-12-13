"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon } from "@/components/icons/PauseIcon";
import { cx } from "@/lib/cx";
import styles from "./TypewriterWord.module.css";

const HOLD_MS = 2000;
const TYPE_MS = 90;
const DELETE_MS = 50;
const CYCLES = 2;

type TypewriterWordProps = {
  /** The first word is the main one: server-rendered, read by assistive tech, and where the motion ends. */
  words: readonly string[];
  /** Accessible name of the stop button. */
  stopLabel: string;
  /** Positions the stop button (absolute, against the nearest positioned ancestor). */
  stopClassName: string;
};

// Deletes and types each word in turn, CYCLES times, then settles on the first one.
// It runs past 5s, so a stop button is shown while it moves (WCAG 2.2.2). The caret and
// button exist only while running, so the server HTML is just the sentence. Words are
// drawn from `data-text` by CSS so the DOM text is just the main word, once.
export function TypewriterWord({ words, stopLabel, stopClassName }: TypewriterWordProps) {
  const [text, setText] = useState(words[0]);
  const [running, setRunning] = useState(false);
  const wordRef = useRef<HTMLSpanElement>(null);
  const stopRef = useRef<HTMLButtonElement>(null);
  const finishRef = useRef<() => void>(undefined);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const queue = Array.from({ length: CYCLES }, () => [...words.slice(1), words[0]]).flat();
    let shown = words[0];
    let next = 0;
    let timer: ReturnType<typeof setTimeout>;

    // The button unmounts here; if it had focus, the word takes it so focus isn't lost.
    const finish = () => {
      clearTimeout(timer);
      if (document.activeElement === stopRef.current) wordRef.current?.focus();
      setText(words[0]);
      setRunning(false);
    };
    finishRef.current = finish;

    const erase = () => {
      shown = shown.slice(0, -1);
      setText(shown);
      timer = shown ? setTimeout(erase, DELETE_MS) : setTimeout(type, TYPE_MS);
    };

    const type = () => {
      const target = queue[next];
      shown = target.slice(0, shown.length + 1);
      setText(shown);
      if (shown !== target) {
        timer = setTimeout(type, TYPE_MS);
      } else if (++next < queue.length) {
        timer = setTimeout(erase, HOLD_MS);
      } else {
        finish();
      }
    };

    timer = setTimeout(() => {
      setRunning(true);
      erase();
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span ref={wordRef} className={styles.root} tabIndex={-1}>
      <span className={styles.srOnly}>{words[0]}</span>
      <span className={styles.stage} aria-hidden="true" data-running={running || undefined}>
        {/* Invisible copies of every word: the slot takes the widest one, so the line never reflows. */}
        {words.map((word) => (
          <span key={word} className={styles.sizer} data-text={word} />
        ))}
        <span className={styles.typed} data-text={text} />
      </span>
      {running && (
        <button
          ref={stopRef}
          type="button"
          className={cx(styles.stop, stopClassName)}
          aria-label={stopLabel}
          onClick={() => finishRef.current?.()}
        >
          <PauseIcon />
        </button>
      )}
    </span>
  );
}
