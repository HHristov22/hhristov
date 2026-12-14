import { profile } from "../../content/profile";
import styles from "./HeroSection.module.css";
export default function HeroSection() {
  return <section className={styles.hero} id="intro" aria-labelledby="intro-title">
    <div className={styles.eyebrow}><span /> {profile.location} <span className={styles.divider}>/</span> Personal portfolio</div>
    <p className={styles.name}>Hello, I’m {profile.name}.</p>
    <h1 id="intro-title">Curiosity meets code.<br /><span>Ideas become projects.</span></h1>
    <div className={styles.bottom}><p>A machine learning enthusiast exploring AI, computer vision, and the web. I learn by building things and sharing the process.</p>
    <div className={styles.actions}><a className={styles.primary} href="#projects">Explore my work <span aria-hidden="true">↗</span></a><a href="#contact-me">Let’s talk <span aria-hidden="true">↗</span></a></div></div>
    <div className={styles.caption}><span>Machine learning · Computer vision · Web development</span><a href={profile.cv} download>Download CV ↓</a></div>
  </section>;
}
