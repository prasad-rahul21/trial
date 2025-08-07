import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InterestChip from '../components/InterestChip';
import ToggleSwitch from '../components/ToggleSwitch';
import '../styles/Profile.css';

interface ProfileProps {
  userInterests: string[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Profile: React.FC<ProfileProps> = ({ userInterests, isDarkMode, toggleDarkMode }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      className="profile-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="profile-header">
        <div className="avatar-placeholder">
          <span>U</span>
        </div>
        <h2>User Name</h2>
        <p>user.email@example.com</p>
      </div>

      <div className="profile-section">
        <div className="section-header">
          <h3>Your Interests</h3>
          <button onClick={() => navigate('/interests')}>Edit</button>
        </div>
        <div className="interests-display">
          {userInterests.length > 0 ? (
            userInterests.map(interest => (
              <InterestChip key={interest} label={interest} isSelected={true} onSelect={() => {}} />
            ))
          ) : (
            <p className="no-interests-message">You haven't selected any interests yet.</p>
          )}
        </div>
      </div>

      <div className="profile-section">
        <div className="section-header">
          <h3>Settings</h3>
        </div>
        <div className="setting-item">
          <label>Dark Mode</label>
          <ToggleSwitch isOn={isDarkMode} onToggle={toggleDarkMode} />
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
