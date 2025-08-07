import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '../contexts/ToastContext';
import { MOCK_ARTICLES } from '../utils/mockData';
import { Article } from '../types';
import ArticleCard from '../components/ArticleCard';
import '../styles/Home.css';

interface HomeProps {
  onSaveArticle: (article: Article) => void;
}

const Home: React.FC<HomeProps> = ({ onSaveArticle }) => {
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES);
  const { showToast } = useToast();

  const handleSwipe = (direction: 'left' | 'right', swipedArticle: Article) => {
    if (direction === 'right') {
      onSaveArticle(swipedArticle);
      showToast('Article saved!', 'success');
    }
    setArticles(prevArticles => prevArticles.filter(a => a.id !== swipedArticle.id));
  };

  const handleAction = (direction: 'left' | 'right') => {
    if (articles.length > 0) {
      const topArticle = articles[articles.length - 1];
      handleSwipe(direction, topArticle);
    }
  };

  return (
    <div className="home-container">
      <div className="card-stack">
        <AnimatePresence>
          {articles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              onSwipe={(direction) => handleSwipe(direction, article)}
              index={index}
              total={articles.length}
            />
          ))}
        </AnimatePresence>
        {articles.length === 0 && (
          <div style={{ textAlign: 'center', color: '#666' }}>
            <h2>All out of articles!</h2>
            <p>Come back later for more.</p>
          </div>
        )}
      </div>

      <div className="swipe-buttons">
        <motion.button
          className="swipe-button skip-button"
          onClick={() => handleAction('left')}
          disabled={articles.length === 0}
          whileTap={{ scale: 0.9 }}
        >
          Skip
        </motion.button>
        <motion.button
          className="swipe-button save-button"
          onClick={() => handleAction('right')}
          disabled={articles.length === 0}
          whileTap={{ scale: 0.9 }}
        >
          Save
        </motion.button>
      </div>
    </div>
  );
};

export default Home;
