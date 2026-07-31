import { skillsData } from '../data/skills';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.aboutPage}>
      <section className={styles.bioSection}>
        <h1>About Me</h1>
        <p>
          I specialise in crafting scalable, accessible, and responsive client-side web applications.
          With a strong foundation in modern JavaScript, React ecosystem, state management, and CSS architectures,
          I focus on transforming complex ideas into intuitive user interfaces.
        </p>
      </section>

      <section className={styles.skillsSection}>
        <h2>Technical Stack & Skills</h2>
        <div className={styles.skillsGrid}>
          {skillsData.map((categoryGroup, index) => (
            <div key={index} className={styles.skillCategoryCard}>
              <h3>{categoryGroup.category}</h3>
              <ul className={styles.skillList}>
                {categoryGroup.items.map((skill, skillIdx) => (
                  <li key={skillIdx} className={styles.skillChip}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;