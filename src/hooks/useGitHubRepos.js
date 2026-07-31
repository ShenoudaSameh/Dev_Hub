import { useState, useEffect } from 'react';
import axios from 'axios';

export const useGitHubRepos = (username) => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchRepos = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
        );
        setRepos(response.data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch GitHub projects.');
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [username]);

  return { repos, loading, error };
};