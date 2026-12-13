import SectionHeading from "../../shared/ui/SectionHeading";
import ContactForm from "./ContactForm";
import styles from "./ContactSection.module.css";
export default function ContactSection() {
  return <div className={styles.section}><section className="contact-us-section" id="contact-me" aria-label="Contact Me"><SectionHeading>Contact Me</SectionHeading><article><ContactForm /></article></section></div>;
}
