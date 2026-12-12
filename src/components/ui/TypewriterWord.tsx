"use client";

import { useEffect, useState } from "react";
import styles from "./TypewriterWord.module.css";

const HOLD_MS = 2000;
const TYPE_MS = 90;
const DELETE_MS = 50;

type TypewriterWordProps = {
  /** The first word is the main one: server-rendered, read by assistive tech, and where the motion ends. */
  words: readonly string[];
  cycles?: number;
};

// Deletes and types each word in turn, `cycles` times, then settles on the first one
// (finite motion, WCAG 2.2.2). Words are drawn from `data-text` by CSS so the DOM text
// is just the main word, once.
export function TypewriterWord({ words, cycles = 2 }: TypewriterWordProps) {
  const [text, setText] = useState(words[0]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const queue = Array.from({ length: cycles }, () => [...words.slice(1), words[0]]).flat();
    let shown = words[0];
    let next = 0;
    let timer: ReturnType<typeof setTimeout>;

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
        setDone(true);
      }
    };

    timer = setTimeout(erase, HOLD_MS);
    return () => clearTimeout(timer);
  }, [words, cycles]);

  return (
    <span className={styles.root}>
      <span className={styles.srOnly}>{words[0]}</span>
      <span className={styles.stage} aria-hidden="true" data-done={done || undefined}>
        {/* Invisible copies of every word: the slot takes the widest one, so the line never reflows. */}
        {words.map((word) => (
          <span key={word} className={styles.sizer} data-text={word} />
        ))}
        <span className={styles.typed} data-text={text} />
      </span>
    </span>
  );
}
