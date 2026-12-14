import { projects } from "../../content/projects";
import SectionHeading from "../../shared/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectsSection.module.css";
export default function ProjectsSection() {
  return <section className={styles.section} id="projects" aria-label="Selected work"><div className={styles.heading}><div><p className={styles.label}>01 / Selected work</p><SectionHeading>Built to explore.</SectionHeading></div><p>A selection of experiments,<br />applications, and things I’ve learned.</p></div><div className={styles.grid}>{projects.map((project, index) => <ProjectCard key={project.id} project={project} featured={index === 0} />)}</div></section>;
}
