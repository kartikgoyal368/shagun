import React, { useState, useEffect } from 'react';
import { fetchProfileData } from './api/profileService';
import './ProfileSection.css';

const ProfileSection = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      const data = await fetchProfileData();
      setProfileData(data);
      setError(null);
    } catch (err) {
      setError('Failed to load profile data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-section">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-section">
        <div className="error">{error}</div>
      </div>
    );
  }

  const { teamName, questionsSolved, rank, availablePoints } = profileData;

  return (
    <div className="profile-section">
      <div className="profile-header">
        <div className="logo">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">TechAuction 2.0</span>
        </div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#leaderboard">Leaderboard</a>
          <a href="#problems">Problems</a>
        </nav>
        <button className="profile-btn">My Profile</button>
      </div>

      <h1 className="team-name">{teamName}</h1>

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon"></div>
          <div className="stat-content">
            <div className="stat-label">Questions Solved</div>
            <div className="stat-value">{questionsSolved}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"></div>
          <div className="stat-content">
            <div className="stat-label">Rank</div>
            <div className="stat-value">{rank}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"></div>
          <div className="stat-content">
            <div className="stat-label">Available Points</div>
            <div className="stat-value">{availablePoints}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
