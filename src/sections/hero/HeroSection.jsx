import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { profile } from "../../content/profile";
import styles from "./HeroSection.module.css";
export default function HeroSection() {
  const el = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const typed = new Typed(el.current, { strings: profile.skills, typeSpeed: 125, backSpeed: 80, loop: true });
    return () => typed.destroy();
  }, []);
  return <div className={styles.section}><section className="hero-section" id="intro">
    <article><h1>Hi, There!<br />I&apos;m {profile.name}</h1>
      <p>I am a <span>{profile.role}</span> from {profile.location}.</p>
      <ul className="socials">{profile.socials.map((social) => <li key={social.label}><a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}><i aria-hidden="true" className={`fa-brands ${social.icon}`} /></a></li>)}</ul>
      <a className="btn" href={profile.cv} download>Download CV</a>
    </article>
    <article><h2>Tech Stack:</h2><div><span ref={el}>{profile.skills[0]}</span></div></article>
  </section></div>;
}
