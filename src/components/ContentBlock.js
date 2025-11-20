import React, { useState } from 'react';
import '../styles/ContentBlock.css'; 

// Component for the collapsible sections at the bottom
const CollapsibleSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapsible-section">
      <div className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
        <h3>{title}</h3>
        <span className={`arrow ${isOpen ? 'open' : ''}`}>›</span>
      </div>
      {/* Content expands/collapses based on the 'open' class */}
      <div className={`collapsible-content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
};


const ContentBlock = () => {
  return (
    <div className="content-block-wrapper">
      
      {/* 1. Main Content Block */}
      <div className="main-content-block">
        
        {/* Title */}
        <h2>Erobella and Adultseek - when two become one.</h2>
        
        {/* Paragraphs */}
        <p>
          We’re delighted to announce that Erobella has joined forces with Adultseek. This means we can now offer you more profiles than ever before, and more chances for you to find your perfect 'date' for tonight.
        </p>
        <p>
          Erobella is one of Europe’s largest erotic portals, and this merger with Adultseek shows just how dedicated we are to bringing our love for all things escorting to Blighty.
          With thousands of escort and masseuse profiles just waiting to be clicked on, our job is to make sure you never go lonely. Whether independent or agency, big boobs or small, diversity is our trademark.
        </p>
        <p>
          So what are you waiting for? Click on the profiles and start enjoying the best company that this green and pleasant land has to offer!
        </p>
        
        {/* --- Sub-Sections --- */}
        
        <h3>Experiences Tailored To You</h3>
        <p>
          At Erobella and Adultseek, we understand that our clients have a wide range of needs and desires. With so many UK escorts to choose from, we make sure you can find someone to meet any of your fantasies. No matter what type of experience you are looking for, we have you covered.
        </p>
        <p>
          **Girlfriend Experience (GFE):** True to its name, this service delivers the warmth and intimacy of a genuine romantic companion. Many London-based escorts offer this service, letting you build meaningful rapport, attend social events side by side, or simply savor a passionately tailored evening together.
        </p>
        <p>
          **Porn Star Experience:** The porn star experience is for those wanting UK escorts to fulfill their most erotic fantasies. Erobella and Adultseek feature many escorts that are willing to please your every need, from domination to roleplay... and everything in between!
        </p>
        
        <h3>Full UK Coverage</h3>
        <p>
          Whether you are in England, Ireland, Scotland, or Wales you will be able to find an escort to suit your needs. From **Paisley to London**, our nationwide database is updated day and night.
        </p>
        
        <h3>Find Your UK Escort Today</h3>
        <p>
          Whatever your desires, Erobella has the perfect escort waiting for you. Best of all, you can browse our platform with complete peace of mind because everything here is fully discreet, safe, and secure. Join thousands of delighted clients by signing up today, and explore our ever-growing directory of escorts across the UK.
        </p>
      </div>

      {/* 2. Collapsible Footer Sections */}
      <div className="collapsible-footer">
        
        <CollapsibleSection title="Popular Searches">
          {/* Placeholder content for when this section is open */}
          <ul className="search-list">
            <li>London Escorts</li>
            <li>Manchester Escorts</li>
            <li>Glasgow Escorts</li>
            <li>Slough Escorts</li>
          </ul>
        </CollapsibleSection>
        
        <CollapsibleSection title="More Popular Searches">
          {/* Placeholder content */}
          <p>This section would contain an extended list of popular search terms.</p>
        </CollapsibleSection>
        
        <CollapsibleSection title="Legals">
          {/* Placeholder content */}
          <p>This section would contain links to Terms & Conditions, Privacy Policy, etc.</p>
        </CollapsibleSection>
        
      </div>
    </div>
  );
};

export default ContentBlock;