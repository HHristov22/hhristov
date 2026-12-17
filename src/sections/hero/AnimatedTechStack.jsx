import { useEffect, useState } from "react";
import { profile } from "../../content/profile";
import styles from "./AnimatedTechStack.module.css";

export default function AnimatedTechStack() {
  const [text, setText] = useState(profile.skills[0]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;

    function restart() {
      clearTimeout(timer);
      setText(profile.skills[0]);
      if (preference.matches) return;
      let index = 0;
      let length = profile.skills[0].length;
      let deleting = true;

      function tick() {
        const word = profile.skills[index];
        length += deleting ? -1 : 1;
        setText(word.slice(0, length));
        let delay = deleting ? 75 : 125;
        if (length === 0) {
          index = (index + 1) % profile.skills.length;
          deleting = false;
          delay = 300;
        } else if (length === word.length && !deleting) {
          deleting = true;
          delay = 1800;
        }
        timer = setTimeout(tick, delay);
      }
      timer = setTimeout(tick, 1800);
    }

    restart();
    preference.addEventListener("change", restart);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener("change", restart);
    };
  }, []);

  return (
    <div className={styles.command}>
      <div className={styles.commandLine} aria-hidden="true">
        <span className={styles.prompt}>›</span>
        <span className={styles.prefix}>Build with</span>
        <span className={styles.word}>{text}<span className={styles.cursor} /></span>
      </div>
      <span className={styles.accessible}>Languages: {profile.skills.join(", ")}</span>
      <div className={styles.hint} aria-hidden="true"><span>↳ ideas → experiments → projects</span></div>
    </div>
  );
}
