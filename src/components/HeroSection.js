import '../styles/HeroSection.css'; // Assuming you have a CSS file for styling
// NOTE: Replace '/path/to/hero-image.jpg' with the actual path to your image file
import heroImage from '../assets/hero-image.png'; 

const HeroSection = () => {
  return (
    <div className="hero-section">
      
      {/* 1. Left Column: Text and Search Form */}
      <div className="hero-content">
        
        <h2 className="hero-title">
          The home of Ethiopian <span className="highlight-text">escorts</span>
        </h2>
        
        <p className="hero-subtitle">
          Search 15,000+ escorts, including those from Adultseek.
        </p>
        
        {/* Search Bar Container */}
        <div className="search-container">
          <div className="search-input-wrapper">
            {/* Using a search icon placeholder */}
            <span className="search-icon">🔍</span> 
            <input 
              type="text" 
              placeholder="Please enter a location or username" 
              className="location-input"
            />
          </div>
          
          <button className="search-button">
            Search
          </button>
        </div>
        
      </div>
      
      {/* 2. Right Column: Image */}
      <div className="hero-image-container">
        {/* The image is typically handled as a background image in CSS 
            for better control, but here we use an <img> tag for simplicity. 
            The actual image styling will be handled in CSS. */}
        <img 
          src={heroImage} // Make sure this path is correct
          alt="A woman walking past a bar" 
          className="hero-image"
        />
      </div>
      
    </div>
  );
};

export default HeroSection;