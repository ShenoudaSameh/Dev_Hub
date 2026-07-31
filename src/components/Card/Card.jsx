import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import styles from './Card.module.css';

const Card = ({ project }) => {
  const { title, description, technologies, githubUrl, liveDemoUrl } = project;

  return (
    <article className={styles.card}>
      <h3>{title}</h3>
      <p>{description}</p>
      
      <div className={styles.techTags}>
        {technologies.map((tech, index) => (
          <span key={index} className={styles.tag}>
            {tech}
          </span>
        ))}
      </div>

      <div className={styles.links}>
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <FaGithub /> <span>Code</span>
          </a>
        )}
        {liveDemoUrl && (
          <a href={liveDemoUrl} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
            <FaExternalLinkAlt /> <span>Live Demo</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default Card;