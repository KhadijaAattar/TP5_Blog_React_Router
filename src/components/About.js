import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  function goHome() {
    navigate('/');
  }

  return (
    <>
      <h1>À Propos</h1>
      <button onClick={goHome}>Retour à l'accueil</button>
    </>
  );
}
