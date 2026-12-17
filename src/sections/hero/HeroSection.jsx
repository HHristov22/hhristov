import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import AnimatedTechStack from "./AnimatedTechStack";
import { profile } from "../../content/profile";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const [cvOpen, setCvOpen] = useState(false);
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
          <p className={styles.request}><span aria-hidden="true">›</span> Show me what you build and what drives you.</p>
          <div className={styles.response}>
            <p className={styles.name}>Hello, I’m {profile.name}.</p>
            <h1 id="intro-title">AI & software development.<br /><span>From idea to implementation.</span></h1>
            <p className={styles.description}>I build AI-powered applications, computer vision solutions, and modern web experiences. I turn complex problems into practical software.</p>
            <div className={styles.focus}><span>focus</span> AI Agents & Automation · Applied Machine Learning · Computer Vision · Modern Web</div>
            <div className={styles.focus}>
              <span>growth</span>
              <span className={styles.learningText}>Learning, building, and improving with every iteration<span className={styles.learningDots} aria-hidden="true"><i /><i /><i /></span></span>
            </div>
          </div>
          <AnimatedTechStack />
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.actions}>
          <a className={styles.primary} href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <button className={styles.download} type="button" aria-haspopup="dialog" onClick={() => setCvOpen(true)}>
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
            Download CV <span className={styles.fileType}>PDF</span>
          </button>
          <a href="#contact-me">Let’s talk <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <Dialog open={cvOpen} onClose={() => setCvOpen(false)} maxWidth="xs" fullWidth aria-labelledby="cv-dialog-title"
        PaperProps={{ sx: { backgroundColor: "#17181c", backgroundImage: "none", border: "1px solid #303137", borderRadius: "14px", padding: "24px" } }}
        sx={{ "& .MuiBackdrop-root": { backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" } }}>
        <div className={styles.cvTerminal}>
          <div className={styles.cvTerminalHeader}><span aria-hidden="true">›_</span><h2 id="cv-dialog-title">CV / Codex CLI</h2><span>~/hristo</span></div>
          <p className={styles.cvCommand}><span aria-hidden="true">❯</span> update cv --one-last-tweak</p>
          <div className={styles.cvLoader} aria-hidden="true">
            <span className={styles.cvSpinner}><i /><i /><i /></span>
            <div className={styles.cvLoadingMessages}>
              <span>Spending tokens on first impressions…</span>
              <span>Credits running low. Standards still high.</span>
              <span>Just one more prompt…</span>
            </div>
          </div>
          <p className={styles.cvNotice}>CV update in progress. Back soon.</p>
          <div className={styles.cvActions}>
            <a href="#contact-me" onClick={() => setCvOpen(false)}>Get in touch ↗</a>
            <button type="button" onClick={() => setCvOpen(false)}>esc · close</button>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
