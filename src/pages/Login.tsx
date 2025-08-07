import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [isButtonEnabled, setIsButtonEnabled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // A simple validation: check if email is in a valid format and mobile has a certain length.
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isMobileValid = mobile.length >= 10; // Simple length check for demo
    setIsButtonEnabled(isEmailValid && isMobileValid);
  }, [email, mobile]);

  const handleContinue = () => {
    if (isButtonEnabled) {
      navigate('/interests');
    }
  };

  return (
    <motion.div
      className="login-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="login-form">
        <h1>Welcome</h1>
        <p>Sign in to continue</p>
        <div className="input-group">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email Address"
            className="form-input"
          />
        </div>
        <div className="input-group">
          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            aria-label="Mobile Number"
            className="form-input"
          />
        </div>
        <motion.button
          className="btn btn-primary"
          onClick={handleContinue}
          disabled={!isButtonEnabled}
          whileTap={{ scale: isButtonEnabled ? 0.98 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          Continue
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Login;
