import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Interests from './pages/Interests';
import Home from './pages/Home';
import Bookmarks from './pages/Bookmarks';
import ArticleDetail from './pages/ArticleDetail';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import { Article } from './types';
import { MOCK_ARTICLES } from './utils/mockData';
import { ToastProvider } from './contexts/ToastContext';
import './styles/globals.css';
import './styles/components.css';
import './styles/Toast.css';

interface AppContentProps {
  userInterests: string[];
  savedArticles: Article[];
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  handleSaveArticle: (article: Article) => void;
  handleRemoveArticle: (articleId: number) => void;
  setUserInterests: (interests: string[]) => void;
}

const AppContent: React.FC<AppContentProps> = ({
  userInterests,
  savedArticles,
  isDarkMode,
  setIsDarkMode,
  handleSaveArticle,
  handleRemoveArticle,
  setUserInterests,
}) => {
  const location = useLocation();
  const showNavbar = ['/home', '/bookmarks', '/profile'].includes(location.pathname);

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<Login />} />
          <Route path="/interests" element={<Interests setUserInterests={setUserInterests} />} />
          <Route path="/home" element={<Home onSaveArticle={handleSaveArticle} />} />
          <Route path="/bookmarks" element={<Bookmarks savedArticles={savedArticles} onRemoveArticle={handleRemoveArticle} />} />
          <Route path="/article/:id" element={<ArticleDetail articles={MOCK_ARTICLES} />} />
          <Route
            path="/profile"
            element={
              <Profile
                userInterests={userInterests}
                isDarkMode={isDarkMode}
                toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
              />
            }
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AnimatePresence>
      {showNavbar && <Navbar />}
    </>
  );
};

const App: React.FC = () => {
  const [userInterests, setUserInterests] = useState<string[]>([]);
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode);
  }, [isDarkMode]);

  const handleSaveArticle = (article: Article) => {
    if (!savedArticles.some(a => a.id === article.id)) {
      setSavedArticles(prev => [...prev, article]);
    }
  };

  const handleRemoveArticle = (articleId: number) => {
    setSavedArticles(prev => prev.filter(a => a.id !== articleId));
  };

  return (
    <ToastProvider>
      <Router>
        <div className="app-container">
          <AppContent
            userInterests={userInterests}
            savedArticles={savedArticles}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            handleSaveArticle={handleSaveArticle}
            handleRemoveArticle={handleRemoveArticle}
            setUserInterests={setUserInterests}
          />
        </div>
      </Router>
    </ToastProvider>
  );
};

export default App;
