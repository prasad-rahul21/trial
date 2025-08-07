import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Article } from '../types';
import '../styles/Home.css';

interface ArticleCardProps {
  article: Article;
  onSwipe: (direction: 'left' | 'right') => void;
  index: number;
  total: number;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSwipe, index, total }) => {
  const x = useMotionValue(0);
  const isTopCard = index === total - 1;

  // Rotate the card as it's dragged
  const rotate = useTransform(x, [-200, 200], [-30, 30]);

  // Show the "like" or "nope" overlay as the card is dragged
  const likeOpacity = useTransform(x, [10, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, -10], [1, 0]);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 100) {
      onSwipe('right');
    } else if (info.offset.x < -100) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      className="article-card"
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 50%), url(${article.image})`,
        x: isTopCard ? x : 0,
        rotate: isTopCard ? rotate : 0,
        zIndex: index,
      }}
      drag={isTopCard ? "x" : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={isTopCard ? handleDragEnd : undefined}
      initial={{ scale: 1, y: 0 }}
      animate={{
        scale: 1 - (total - 1 - index) * 0.05,
        y: (total - 1 - index) * -10,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      exit={{ x: x.get() > 0 ? 300 : -300, opacity: 0, scale: 0.5, transition: { duration: 0.4 } }}
    >
      <motion.div className="overlay-like" style={{ opacity: likeOpacity }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
      <motion.div className="overlay-nope" style={{ opacity: nopeOpacity }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 6L18 18" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
      <div className="card-content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
      </div>
    </motion.div>
  );
};

export default ArticleCard;
