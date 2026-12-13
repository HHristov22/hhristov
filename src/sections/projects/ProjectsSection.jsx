import { projects } from "../../content/projects";
import SectionHeading from "../../shared/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import styles from "./ProjectsSection.module.css";
export default function ProjectsSection() {
  return <div className={styles.section}><section className="projects-section" id="projects" aria-label="Projects"><SectionHeading>Projects</SectionHeading><article>{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</article></section></div>;
}
