import { useState } from 'react';
import { projectsData } from '../data/projects';
import Card from '../components/Card/Card';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import styles from './Projects.module.css';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('curated');
  const { repos, loading, error } = useGitHubRepos('ShenoudaSameh');

  return (
    <div className={styles.projectsPage}>
      <section className={styles.header}>
        <h1>Projects & Showcase</h1>
        <p>Explore curated projects or view dynamic repositories directly from GitHub.</p>
        
        {/* Tab Switcher */}
        <div className={styles.tabContainer}>
          <button
            className={`${styles.tabBtn} ${activeTab === 'curated' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('curated')}
          >
            Curated Projects
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'github' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('github')}
          >
            Live GitHub Repos
          </button>
        </div>
      </section>

      {/* Curated Tab */}
      {activeTab === 'curated' && (
        <div className={styles.grid}>
          {projectsData.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </div>
      )}

      {/* GitHub Live Tab */}
      {activeTab === 'github' && (
        <div className={styles.githubContainer}>
          {loading && <div className={styles.loader}>Fetching live repositories from GitHub...</div>}
          {error && <div className={styles.error}>{error}</div>}
          {!loading && !error && (
            <div className={styles.grid}>
              {repos.map((repo) => (
                <Card
                  key={repo.id}
                  project={{
                    id: repo.id.toString(),
                    title: repo.name,
                    description: repo.description || 'No description provided.',
                    technologies: repo.language ? [repo.language] : ['JavaScript'],
                    githubUrl: repo.html_url,
                    liveDemoUrl: repo.homepage || null,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Projects;