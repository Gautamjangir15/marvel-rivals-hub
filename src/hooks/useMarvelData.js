import { useState, useEffect } from 'react';
import marvelData from '../data/marvel_data.json';

export const useMarvelData = () => {
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setHeroes(marvelData);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  }, []);

  const getHeroByName = (name) => {
    if (!heroes.length) return null;
    const decodedName = decodeURIComponent(name).toLowerCase().trim();
    return heroes.find(
      hero => hero['Hero Name'] && hero['Hero Name'].toLowerCase() === decodedName
    );
  };

  const getHeroesByRole = (role) => {
    if (!role || role === 'ALL') return heroes;
    return heroes.filter(
      hero => hero['Hero Type'] && hero['Hero Type'].toUpperCase() === role.toUpperCase()
    );
  };

  const searchHeroes = (query) => {
    if (!query) return heroes;
    const lowerQuery = query.toLowerCase();
    return heroes.filter(
      hero => hero['Hero Name'] && hero['Hero Name'].toLowerCase().includes(lowerQuery)
    );
  };

  const getHeroTypes = () => {
    const types = new Set();
    heroes.forEach(hero => {
      if (hero['Hero Type']) {
        types.add(hero['Hero Type']);
      }
    });
    return ['ALL', ...Array.from(types)];
  };

  return {
    heroes,
    loading,
    error,
    getHeroByName,
    getHeroesByRole,
    searchHeroes,
    getHeroTypes,
  };
};