import { profile } from "../../content/profile";
import ContactForm from "./ContactForm";
import styles from "./ContactSection.module.css";
export default function ContactSection() {
  return <section className={styles.section} id="contact-me" aria-labelledby="contact-title"><div><p className={styles.label}>04 / Get in touch</p><h2 id="contact-title">Have an idea?<br /><span>Let’s talk.</span></h2><p className={styles.description}>A project, a question, or a shared curiosity.<br />I’d love to hear from you.</p><div className={styles.socials}>{profile.socials.map((social) => <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer"><i className={`fa-brands ${social.icon}`} aria-hidden="true" /><span className={styles.socialText}><strong>{social.label}</strong><span>{social.label === "GitHub" ? "Explore the code" : "Let’s connect"}</span></span><span className={styles.socialArrow} aria-hidden="true">↗</span></a>)}</div></div><ContactForm /></section>;
}
