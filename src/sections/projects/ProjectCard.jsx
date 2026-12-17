import PropTypes from "prop-types";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <a
        className={styles.image}
        href={`#/projects/${project.id}`}
        aria-label={`Explore ${project.name}`}
      >
        <img srcSet={`${project.image.replace(".webp", "-small.webp")} 720w, ${project.image} 1600w`} sizes={featured ? "(max-width: 750px) 100vw, 650px" : "(max-width: 650px) 100vw, 550px"} src={project.image} alt={`${project.name} cover`} loading="lazy" />
        <span aria-hidden="true">↗</span>
      </a>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{featured ? "Featured project" : project.category}</span>
          <a href={`#/projects/${project.id}`}>
            Explore project <span aria-hidden="true">↗</span>
          </a>
        </div>
        <h3>
          <a href={`#/projects/${project.id}`}>
            {project.name}
          </a>
        </h3>
        <div className={styles.period} aria-label={`Project period: ${project.startYear} — ${project.periodLabel || project.endYear}`}>
          <time dateTime={String(project.startYear)}>{project.startYear}</time>
          {(project.periodLabel || project.startYear !== project.endYear) && <span aria-hidden="true">—</span>}
          {project.periodLabel ? <span className={styles.periodLabel}>{project.periodLabel}</span> : project.startYear !== project.endYear && <time dateTime={String(project.endYear)}>{project.endYear}</time>}
        </div>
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
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    linkLabel: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    periodLabel: PropTypes.string,
    startYear: PropTypes.number.isRequired,
    endYear: PropTypes.number.isRequired,
    skills: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
};
