import React from 'react';
import { Link } from 'react-router-dom';

export default function Articles() {
  return (
    <>
      <h1>Liste des articles : l’article 1</h1>
      <Link to="/articles/1">Afficher les détails</Link>
      <br />
      <Link to="/articles/2">Article 2</Link>
    </>
  );
}
