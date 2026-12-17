import PropTypes from "prop-types";
import styles from "./ProjectPage.module.css";
export default function ProjectPage({ project }) {
  const period = project.periodLabel || (project.startYear === project.endYear ? null : project.endYear);
  return <article className={styles.page}>
    <a className={styles.back} href="#projects">← Back to projects</a>
    <p className={styles.category}>{project.category} / {project.startYear}{period && ` — ${period}`}</p>
    <h1>{project.name}</h1><p className={styles.headline}>{project.headline}</p>
    <div className={styles.links}><a href={project.repository} target="_blank" rel="noopener noreferrer">View source ↗</a>{project.url !== project.repository && <a href={project.url} target="_blank" rel="noopener noreferrer">Visit live project ↗</a>}</div>
    <img className={styles.cover} src={project.image} alt={`${project.name} cover`} />
    <div className={styles.overview}><h2>At a glance</h2><p>{project.summary}</p></div>
    <section className={styles.workflow} aria-labelledby="workflow-title"><p className={styles.category}>Under the hood</p><h2 id="workflow-title">{project.workflowTitle}</h2><p>{project.overview}</p><ol>{project.workflow.map((step, index) => <li key={step.title}><span className={styles.number}>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol></section>
    <section className={styles.stack}><h2>Technologies & capabilities</h2><ul>{project.technologies.map(item => <li key={item}>{item}</li>)}</ul></section>
    <p className={styles.note}>Implementation details: <a href={project.repository} target="_blank" rel="noopener noreferrer">project repository ↗</a></p>
    <a className={styles.back} href="#contact-me">Let’s talk about a project →</a>
  </article>;
}
ProjectPage.propTypes = { project: PropTypes.object.isRequired };
