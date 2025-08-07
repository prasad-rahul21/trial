import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Article } from '../types';
import '../styles/Bookmarks.css';

interface BookmarksProps {
  savedArticles: Article[];
  onRemoveArticle: (articleId: number) => void;
}

const Bookmarks: React.FC<BookmarksProps> = ({ savedArticles, onRemoveArticle }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      className="bookmarks-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="bookmarks-header">
        <h1>Your Bookmarks</h1>
      </div>
      <div className="bookmarks-list">
        <AnimatePresence>
          {savedArticles.length > 0 ? (
            savedArticles.map(article => (
              <motion.div
                key={article.id}
                className="bookmark-item"
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
              >
                <img src={article.image} alt={article.title} className="bookmark-image" />
                <div className="bookmark-content">
                  <h4>{article.title}</h4>
                  <p>{article.description}</p>
                  <div className="bookmark-actions">
                    <motion.button className="btn btn-secondary" onClick={() => navigate(`/article/${article.id}`)} whileTap={{scale: 0.95}}>View</motion.button>
                    <motion.button className="btn" onClick={() => onRemoveArticle(article.id)} whileTap={{scale: 0.95}}>Remove</motion.button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div className="empty-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p>You haven't saved any articles yet.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Bookmarks;
