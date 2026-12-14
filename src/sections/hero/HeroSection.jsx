import AnimatedTechStack from "./AnimatedTechStack";
import { profile } from "../../content/profile";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="intro" aria-labelledby="intro-title">
      <div className={styles.eyebrow}>
        <span /> {profile.location} <span className={styles.divider}>/</span> Personal portfolio
      </div>
      <div className={styles.terminal}>
        <div className={styles.titlebar} aria-hidden="true">
          <span className={styles.controls}><span /><span /><span /></span>
          <span>hristo — portfolio — zsh</span>
        </div>
        <div className={styles.session}>
          <div className={styles.sessionInfo}><span className={styles.sessionName}>✦ hristo / portfolio</span><span>~/projects</span></div>
          <p className={styles.request}><span aria-hidden="true">›</span> Introduce yourself and what you build.</p>
          <div className={styles.response}>
            <p className={styles.name}>Hello, I’m {profile.name}.</p>
            <h1 id="intro-title">Curiosity meets code.<br /><span>Ideas become projects.</span></h1>
            <p className={styles.description}>I build AI-powered applications, computer vision solutions, and modern web experiences. I turn complex problems into practical software.</p>
            <div className={styles.focus}><span>focus</span> AI Agents · Machine Learning · Computer Vision · Web Development</div>
            <div className={styles.focus}>
              <span>learning</span>
              <span className={styles.learningText}>Reinforcing my skills, every day<span className={styles.learningDots} aria-hidden="true"><i /><i /><i /></span></span>
            </div>
          </div>
          <AnimatedTechStack />
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.actions}>
          <a className={styles.primary} href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className={styles.download} href={profile.cv} download>
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
            Download CV <span className={styles.fileType}>PDF</span>
          </a>
          <a href="#contact-me">Let’s talk <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
