import PropTypes from "prop-types";
import { useRevealOnScroll } from "../../shared/hooks/useRevealOnScroll";
import styles from "./ProjectCard.module.css";
export default function ProjectCard({ project }) {
  const ref = useRevealOnScroll();
  return <div ref={ref} className={`${styles.card} card`}>
    <div className={styles.header}><img src={project.image} alt={project.name} loading="lazy" /></div>
    <div className={styles.content}><h3>{project.name}</h3><p>{project.description}</p></div>
    <div className={styles.footer}><a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel}</a></div>
  </div>;
}
ProjectCard.propTypes = { project: PropTypes.shape({ name: PropTypes.string.isRequired, description: PropTypes.string.isRequired, image: PropTypes.string.isRequired, url: PropTypes.string.isRequired, linkLabel: PropTypes.string.isRequired }).isRequired };
