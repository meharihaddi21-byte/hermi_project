// src/components/ProfileCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import '../styles/ProfileCard.css';

const ProfileCard = ({ id, name, location, imageUrl, isVerified, isPartyCard }) => { // Add 'id' to props
  const navigate = useNavigate(); // Initialize useNavigate

  const handleClick = () => {
    if (!isPartyCard) { // Only navigate if it's a regular profile card
      navigate(`/profile/${id}`); // Navigate to the profile detail page
    }
  };

  return (
    // Add onClick handler to the card
    <div className={`profile-card ${isPartyCard ? 'party-card' : ''}`} onClick={handleClick}>
      
      {/* Profile Image/Content */}
      <div className="card-image-wrapper">
        <img 
          src={imageUrl} 
          alt={name} 
          className="profile-image"
        />
        {/* Verification Checkmark (Only shown if isVerified is true) */}
        {isVerified && (
          <span className="verified-check">✔</span> 
        )}
      </div>
      
      {/* Profile Details */}
      <div className="card-details">
        <span className="profile-name">{name}</span>
        <span className="profile-location">{location}</span>
      </div>
      
      {/* Special content for the first 'Party' card (Restored conditional block) */}
      {isPartyCard && (
        <div className="party-overlay">
          <p className="party-title">KINGS CROSS PARTIES</p>
          <a href="#" className="party-link">www.swingersandsinners.co.uk</a>
          <div className="party-logo">SWINGERS PARTIES</div>
        </div>
      )}
    </div>
  );
};

export default ProfileCard;