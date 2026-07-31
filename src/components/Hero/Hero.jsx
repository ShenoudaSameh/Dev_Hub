import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaPaperPlane } from 'react-icons/fa';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.badge}>Welcome to my portfolio</span>
        <h1 className={styles.title}>
          Hi, I'm <span className={styles.highlight}>Shenouda Sameh</span>
        </h1>
        <p className={styles.subtitle}>
          A passionate Front-End Web Developer building clean, modern, and high-performance user interfaces with React and modern web technologies.
        </p>

        <div className={styles.ctaGroup}>
          <Link to="/projects" className={styles.primaryBtn}>
            <span>View Projects</span> <FaArrowRight />
          </Link>
          <Link to="/contact" className={styles.secondaryBtn}>
            <span>Get In Touch</span> <FaPaperPlane />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;