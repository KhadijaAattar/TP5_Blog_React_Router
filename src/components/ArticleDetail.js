import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [articleTitle, setArticleTitle] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (id === '1') {
        setArticleTitle("Titre du premier article");
      } else if (id === '2') {
        setArticleTitle("Titre du deuxième article");
      } else {
        setArticleTitle('');
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  function handleDeleteAndRedirect() {
    console.log("Article supprimé !");
    navigate('/articles');
  }

  return (
    <>
      <h2>Détail de l'article #{id}</h2>
      {articleTitle && <h3>{articleTitle}</h3>}
      <button onClick={handleDeleteAndRedirect}>Supprimer l'Article</button>
    </>
  );
}
