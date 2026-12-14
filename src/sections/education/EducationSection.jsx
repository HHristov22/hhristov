import { certificates } from "../../content/certificates";
import SectionHeading from "../../shared/ui/SectionHeading";
import styles from "./EducationSection.module.css";
export default function EducationSection() {
  return <section className={styles.section} aria-label="Education and certificates"><p className={styles.label}>03 / Always learning</p><SectionHeading>Learning, put into practice.</SectionHeading><div className={styles.grid}>{certificates.map((certificate) => <a className={styles.certificate} key={certificate.id} href={certificate.url} target="_blank" rel="noopener noreferrer"><div><img src={certificate.image} alt={certificate.title} loading="lazy" /></div><h3>{certificate.title} <span aria-hidden="true">↗</span></h3><p>View credential</p></a>)}</div></section>;
}
