import PropTypes from "prop-types";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <a
        className={styles.image}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Explore ${project.name}`}
      >
        <img src={project.image} alt={`${project.name} cover`} loading="lazy" />
        <span aria-hidden="true">↗</span>
      </a>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{featured ? "Featured project" : project.category}</span>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <h3>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.name}
          </a>
        </h3>
        <p>{project.description}</p>
        <ul className={styles.skills} aria-label={`${project.name} skills`}>
          {project.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
        </ul>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  featured: PropTypes.bool,
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    linkLabel: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    skills: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
};
