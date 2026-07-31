import React from 'react';
import Hero from '../components/Hero/Hero';
import Card from '../components/Card/Card';
import { projectsData } from '../data/projects';
import styles from './Home.module.css';

const Home = () => {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className={styles.homeContainer}>
      <Hero />

      <section className={styles.featuredSection}>
        <div className={styles.sectionHeader}>
          <h2>Featured Work</h2>
          <p>A quick look at some recent projects</p>
        </div>

        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;