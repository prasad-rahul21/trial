import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Interests from './pages/Interests';
import Home from './pages/Home';
import Bookmarks from './pages/Bookmarks';
import ArticleDetail from './pages/ArticleDetail';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import { Article } from './types';
import { MOCK_ARTICLES } from './utils/mockData';
import './styles/globals.css';

const App: React.FC = () => {
  const [userInterests, setUserInterests] = useState<string[]>([]);
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const body = document.body;
    if (isDarkMode) {
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
    }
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
    <Router>
      <div className="app-container">
        <Routes>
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
        {/* Render Navbar conditionally based on route */}
        <LocationBasedNavbar />
      </div>
    </Router>
  );
};

// Helper component to conditionally render Navbar
import { useLocation } from 'react-router-dom';

const LocationBasedNavbar: React.FC = () => {
  const location = useLocation();
  const showNavbar = ['/home', '/bookmarks', '/profile'].includes(location.pathname);

  return showNavbar ? <Navbar /> : null;
};


export default App;
