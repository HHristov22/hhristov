import { skillGroups } from "../../content/skills";
import styles from "./SkillsSection.module.css";

export default function SkillsSection() {
  return (
    <section className={styles.section} id="skills" aria-labelledby="skills-title">
      <div className={styles.intro}>
        <p className={styles.label}>02 / Toolkit & mindset</p>
        <h2 id="skills-title">Tools for turning<br />questions into code.</h2>
        <p className={styles.description}>The languages I use, the areas I explore, and the engineering practices that shape how I build.</p>
      </div>
      <div className={styles.groups}>
        {skillGroups.map((group, index) => (
          <section className={styles.group} key={group.id} aria-labelledby={`skills-${group.id}`}>
            <div className={styles.groupHeading}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <h3 id={`skills-${group.id}`}>{group.title}</h3>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </div>
            <p>{group.description}</p>
            <ul aria-label={group.title}>
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
