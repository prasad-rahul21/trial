import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import InterestChip from '../components/InterestChip';
import '../styles/Interests.css';

const MOCK_INTERESTS = [
  'Technology', 'Health & Wellness', 'Finance', 'Startups', 'Science', 'Art',
  'Culture', 'Travel', 'Food', 'Fashion', 'Sports', 'Books', 'Gaming',
  'Movies', 'Music', 'DIY'
];

interface InterestsProps {
  setUserInterests: (interests: string[]) => void;
}

const Interests: React.FC<InterestsProps> = ({ setUserInterests }) => {
  const [selected, setSelected] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleSelectInterest = (interest: string) => {
    setSelected(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const canContinue = selected.length >= 3;

  const handleContinue = () => {
    if (canContinue) {
      setUserInterests(selected);
      navigate('/home');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="interests-container">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="interests-header"
      >
        <h1>Choose Your Interests</h1>
        <p>Select at least 3 to get started.</p>
      </motion.div>

      <motion.div
        className="interests-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {MOCK_INTERESTS.map(interest => (
          <motion.div key={interest} variants={itemVariants}>
            <InterestChip
              label={interest}
              isSelected={selected.includes(interest)}
              onSelect={() => handleSelectInterest(interest)}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="interests-footer">
        <AnimatePresence>
          {canContinue && (
            <motion.button
              className="continue-button-interests"
              onClick={handleContinue}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continue ({selected.length})
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Interests;
