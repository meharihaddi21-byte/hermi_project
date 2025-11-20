// FeaturedProfiles.jsx

import React from 'react';
import ProfileCard from './ProfileCard'; 
import '../styles/FeaturedProfiles.css'; 
import userData from '../data/userData'; 

// --- Preparation of Featured Data ---

// 1. Define the static Party Card entry first
const partyCard = {
  name: "KINGS CROSS", 
  location: "Caledonian, N1", 
  imageUrl: "/images/party-card-bg.jpg", 
  isPartyCard: true,
  isVerified: false
};

// 2. Map the first 9 user models to match the required ProfileCard props
const mappedUserProfiles = userData.slice(0, 9).map(user => ({
  
  // *** KEY CHANGE: Combine Name and Age for the 'name' prop ***
  name: `${user.name} (${user.age})`, 
  
  location: user.location, 
  
  // Accessing the first URL in the imageUrl array
  imageUrl: (Array.isArray(user.imageUrl) && user.imageUrl.length > 0) 
              ? user.imageUrl[0] 
              : null, 
  
  isVerified: user.id === 'F11' || user.id === 'M1' || user.id === 'F13',
  isPartyCard: false 
}));

// 3. Combine the Party Card and the User Profiles into the final list
const profilesData = [partyCard, ...mappedUserProfiles];
// --- End Preparation ---


const FeaturedProfiles = () => {
  return (
    <section className="featured-profiles-section">
      
      {/* Section Header */}
      <h3 className="section-header">
        <span className="header-icon">🌸</span> Featured Profiles
      </h3>
      
      {/* Profile Grid Container */}
      <div className="profiles-grid">
        {profilesData.map((profile, index) => (
          <ProfileCard 
            key={profile.name + index} 
            name={profile.name} // Now includes age, e.g., "Sara L. (25)"
            location={profile.location}
            imageUrl={profile.imageUrl}
            isVerified={profile.isVerified}
            isPartyCard={profile.isPartyCard}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProfiles;