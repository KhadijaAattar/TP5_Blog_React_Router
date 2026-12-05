import React from 'react';
import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>{' | '}
      <Link to="/about">À Propos</Link>{' | '}
      <Link to="/articles">Liste des Articles</Link>
    </nav>
  );
}
