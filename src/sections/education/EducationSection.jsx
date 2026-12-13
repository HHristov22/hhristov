import { certificates } from "../../content/certificates";
import styles from "./EducationSection.module.css";
export default function EducationSection() {
  return <div className={styles.section}><section className="education-section" aria-labelledby="education-title">
    <article>{certificates.map((certificate) => <div key={certificate.id}><a href={certificate.url} target="_blank" rel="noopener noreferrer"><img src={certificate.image} alt={certificate.title} loading="lazy" /></a></div>)}</article>
    <article><h2 id="education-title">Competitions &amp; Certificates</h2><p>Find all certifications on my LinkedIn.</p></article>
  </section></div>;
}
