import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUser, FaCode, FaEnvelope } from 'react-icons/fa';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navContainer}>
        <NavLink to="/" className={styles.brand}>
          DevHub<span>.</span>
        </NavLink>

        <ul className={styles.navLinks}>
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : '')} end>
              <FaHome /> <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : '')}>
              <FaUser /> <span>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={({ isActive }) => (isActive ? styles.active : '')}>
              <FaCode /> <span>Projects</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.active : '')}>
              <FaEnvelope /> <span>Contact</span>
            </NavLink>
          </li>
        </ul>

        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Navbar;