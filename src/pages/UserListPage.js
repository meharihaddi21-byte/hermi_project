// src/pages/UserListPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import userData from '../data/userData'; 
import ProfileCard from '../components/ProfileCard'; 
import AgeRangeSlider from '../components/AgeRangeSlider'; 
import '../styles/UserListPage.css';

// --- Services Data ---
const POPULAR_SERVICES = ['69', 'Dominatrix', 'Threesome (2 women)', 'Erotic massage'];
const ALL_SERVICES_TOP = ['Nuru massage', 'Role play', 'Tantra massage', 'Girlfriend sex', 'Vaginal sex', 'Hand relaxation', 'Wedding Escorts', 'Telephone sex', 'Deep French kisses', 'Thai massage', 'Fetish', 'Deep throat', 'Blowjob', 'Anal sex'];
const ALL_SERVICES_SET = new Set([...POPULAR_SERVICES, ...ALL_SERVICES_TOP]);
const ALL_SERVICES = Array.from(ALL_SERVICES_SET).sort();

// --- Default Data for Other Dropdowns ---
const RADIUS_OPTIONS = ['+5Km', '+10Km', '+20Km', 'All'];
const EXTRA_CONTENT_DATA = {
    gallery: ['Yes', 'No', 'All'],
    videos: ['Yes', 'No', 'All']
};
const CATEGORIES_DATA = {
    meetingPoints: ['Incall', 'Outcall', 'All'],
    types: ['Independent', 'Agency', 'All']
};

const UserListPage = () => {
    const { genderType } = useParams();
    const navigate = useNavigate();
        
    const [filteredUsers, setFilteredUsers] = useState([]);
    
    // 💡 NEW STATE: Controls whether the main filter bar is visible/expanded
    const [isFilterBarExpanded, setIsFilterBarExpanded] = useState(false); 

    // STATE for mutual exclusion (Only one internal filter dropdown open at a time)
    const [openDropdown, setOpenDropdown] = useState(null); 

    // --- Services Filters State ---
    const [selectedServices, setSelectedServices] = useState([]);
    const [servicesSearchTerm, setServicesSearchTerm] = useState('');

    // --- Main Filters ---
    const [selectedLocation, setSelectedLocation] = useState('All');
    const [selectedRadius, setSelectedRadius] = useState('+5Km');

    // --- Features Filters State ---
    const [selectedGender, setSelectedGender] = useState(genderType); 
    const [selectedBodyType, setSelectedBodyType] = useState('All');
    const [selectedHairColour, setSelectedHairColour] = useState('All');
    const DEFAULT_AGE_RANGE = { min: 18, max: 60 };
    const [selectedAgeRange, setSelectedAgeRange] = useState(DEFAULT_AGE_RANGE); 

    // --- CATEGORIES Filters State ---
    const [selectedMeetingPoint, setSelectedMeetingPoint] = useState('All');
    const [selectedType, setSelectedType] = useState('All');

    // --- EXTRA CONTENT Filters State ---
    const [selectedHasGallery, setSelectedHasGallery] = useState('All');
    const [selectedHasVideos, setSelectedHasVideos] = useState('All');
    
    // --- Utility Data for Dropdowns ---
    const uniqueLocations = ['All', ...new Set(userData.map(user => user.location))];
    const uniqueBodyTypes = ['All', ...new Set(userData.map(user => user.bodyType))];
    const uniqueHairColours = ['All', ...new Set(userData.map(user => user.hairColor))];
    
    useEffect(() => {
        setSelectedGender(genderType);
    }, [genderType]);


    // --- Core Mutual Exclusion Logic ---
    const handleToggleDropdown = (name) => {
        setOpenDropdown(prev => (prev === name ? null : name));
    };

    // --- Filter Logic ---
    const applyFilters = () => {
        let tempUsers = userData;

        // 1. Gender Filter 
        tempUsers = tempUsers.filter(
            (user) => user.gender.toLowerCase() === selectedGender
        );

        // 2. Location Filter
        if (selectedLocation !== 'All') {
            tempUsers = tempUsers.filter(user => user.location === selectedLocation);
        }

        // 3. Services Filter
        if (selectedServices.length > 0) {
            tempUsers = tempUsers.filter(user => 
                selectedServices.some(service => 
                    user.services && user.services.includes(service)
                )
            );
        }
        
        // 4. Body Type Filter
        if (selectedBodyType !== 'All') {
            tempUsers = tempUsers.filter(user => user.bodyType === selectedBodyType);
        }

        // 5. Hair Colour Filter
        if (selectedHairColour !== 'All') {
            tempUsers = tempUsers.filter(user => user.hairColor === selectedHairColour);
        }

        // 6. Age Range Filter
        tempUsers = tempUsers.filter(
            user => user.age >= selectedAgeRange.min && user.age <= selectedAgeRange.max
        );

        // 7. Meeting Point Filter
        if (selectedMeetingPoint !== 'All') {
            tempUsers = tempUsers.filter(user => 
                user.meetingPoint && user.meetingPoint.toLowerCase() === selectedMeetingPoint.toLowerCase()
            );
        }
        
        // 8. Type Filter
        if (selectedType !== 'All') {
            tempUsers = tempUsers.filter(user => 
                user.type && user.type.toLowerCase() === selectedType.toLowerCase()
            );
        }

        // 9. Has Gallery Filter
        if (selectedHasGallery !== 'All') {
            const hasGallery = selectedHasGallery === 'Yes';
            tempUsers = tempUsers.filter(user => {
                const userHasGallery = Array.isArray(user.imageUrl) && user.imageUrl.length > 1;
                return userHasGallery === hasGallery;
            });
        }

        // 10. Has Video(s) Filter
        if (selectedHasVideos !== 'All') {
            const hasVideos = selectedHasVideos === 'Yes';
            tempUsers = tempUsers.filter(user => {
                const userHasVideos = !!user.videoUrl;
                return userHasVideos === hasVideos;
            });
        }

        setFilteredUsers(tempUsers);
    };
    
    // Update useEffect dependencies
    useEffect(() => {
        applyFilters();
    }, [selectedLocation, selectedRadius, selectedServices, selectedGender, selectedBodyType, selectedHairColour, selectedAgeRange, selectedMeetingPoint, selectedType, selectedHasGallery, selectedHasVideos]);


    // --- Filter Handlers ---
    const handleAgeChange = (range) => {
        setSelectedAgeRange(range);
    };
    
    const handleApplyAndClose = () => {
        setOpenDropdown(null);
    };
    
    const handleClearFeatures = () => {
        setSelectedBodyType('All');
        setSelectedHairColour('All');
        setSelectedAgeRange(DEFAULT_AGE_RANGE);
    };
    
    const handleClearCategories = () => {
        setSelectedMeetingPoint('All');
        setSelectedType('All');
    };

    const handleClearExtraContent = () => {
        setSelectedHasGallery('All');
        setSelectedHasVideos('All');
    };
    
    const handleClearLocation = () => {
        setSelectedLocation('All');
    };

    const handleClearRadius = () => {
        setSelectedRadius('+5Km');
    };
    
    const handleClearServices = () => {
        setSelectedServices([]);
        setServicesSearchTerm('');
    };

    const handleGenderToggle = () => {
        const newGender = selectedGender === 'female' ? 'male' : 'female';
        setSelectedGender(newGender);
        navigate(`/profiles/${newGender}`);
    };


    // --- Services Checkbox Handler ---
    const handleServiceChange = (service) => {
        setSelectedServices(prev => {
            if (prev.includes(service)) {
                return prev.filter(s => s !== service);
            } else {
                return [...prev, service];
            }
        });
    };

    // Filter services list based on search term
    const filteredAllServices = ALL_SERVICES.filter(service => 
        service.toLowerCase().includes(servicesSearchTerm.toLowerCase())
    );
    
    const filteredPopularServices = servicesSearchTerm
        ? []
        : POPULAR_SERVICES.filter(service => 
            service.toLowerCase().includes(servicesSearchTerm.toLowerCase())
          );


    // --- Helper component for Checkboxes ---
    const CheckboxOption = ({ label, checked, onChange }) => (
        <label className="checkbox-option">
            <input
                type="checkbox"
                value={label}
                checked={checked}
                onChange={() => onChange(label)}
            />
            <span>{label}</span>
        </label>
    );

    // --- Helper component for Radio Buttons ---
    const RadioOption = ({ label, name, checkedValue, onChange }) => (
        <label className="radio-option">
            <input
                type="radio"
                name={name}
                value={label}
                checked={checkedValue === label}
                onChange={() => onChange(label)}
            />
            <span>{label}</span>
        </label>
    );


    return (
        <div className="user-list-page">
            
            {/* 1. FILTER TOGGLE HEADER (Always visible) */}
            <div className="filter-toggle-header">
                 <div className="filter-results-count">
                    Filter {filteredUsers.length} Results
                </div>
                <button 
                    className="toggle-filters-btn"
                    onClick={() => setIsFilterBarExpanded(!isFilterBarExpanded)}
                >
                    {isFilterBarExpanded ? 'Hide Filters ▲' : 'Show Filters ▼'}
                </button>
            </div>


            {/* 2. FILTER BAR (Conditionally rendered/expanded) */}
            {isFilterBarExpanded && (
                <div className="filters-container"> 
                    
                    {/* 1. LOCATION DROPDOWN */}
                    <div className="filter-group location-dropdown-wrapper">
                        <div 
                            className={`filter-dropdown-trigger ${openDropdown === 'location' ? 'open' : ''}`}
                            onClick={() => handleToggleDropdown('location')}
                        >
                            <span>Location</span>
                            <span className="arrow">^</span>
                        </div>

                        {openDropdown === 'location' && (
                            <div className="features-dropdown-content location-dropdown-content">
                                <div className="features-header">
                                    <span className="features-title">Location</span>
                                    <span className="clear-all" onClick={handleClearLocation}>Clear all</span>
                                    <button className="apply-btn" onClick={handleApplyAndClose}>Apply</button>
                                </div>

                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Select Location</span>
                                        <span className="feature-value">{selectedLocation}</span>
                                    </div>
                                    <div className="feature-body radio-group">
                                        {uniqueLocations.map(loc => (
                                            <RadioOption 
                                                key={loc}
                                                label={loc}
                                                name="location"
                                                checkedValue={selectedLocation}
                                                onChange={setSelectedLocation}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* 2. RADIUS DROPDOWN */}
                    <div className="filter-group radius-dropdown-wrapper">
                        <div 
                            className={`filter-dropdown-trigger ${openDropdown === 'radius' ? 'open' : ''}`}
                            onClick={() => handleToggleDropdown('radius')}
                        >
                            <span>Radius</span>
                            <span className="arrow">^</span>
                        </div>

                        {openDropdown === 'radius' && (
                            <div className="features-dropdown-content radius-dropdown-content">
                                <div className="features-header">
                                    <span className="features-title">Radius</span>
                                    <span className="clear-all" onClick={handleClearRadius}>Clear all</span>
                                    <button className="apply-btn" onClick={handleApplyAndClose}>Apply</button>
                                </div>

                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Select Radius</span>
                                        <span className="feature-value">{selectedRadius}</span>
                                    </div>
                                    <div className="feature-body radio-group">
                                        {RADIUS_OPTIONS.map(radius => (
                                            <RadioOption 
                                                key={radius}
                                                label={radius}
                                                name="radius"
                                                checkedValue={selectedRadius}
                                                onChange={setSelectedRadius}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* 3. SERVICES DROPDOWN */}
                    <div className="filter-group services-dropdown-wrapper">
                        <div 
                            className={`filter-dropdown-trigger ${openDropdown === 'services' ? 'open' : ''}`}
                            onClick={() => handleToggleDropdown('services')}
                        >
                            <span>Services</span>
                            <span className="arrow">^</span>
                        </div>

                        {openDropdown === 'services' && (
                            <div className="features-dropdown-content services-dropdown-content">
                                <div className="features-header services-header-sticky">
                                    <span className="features-title">Services</span>
                                    <span className="clear-all" onClick={handleClearServices}>Clear all</span>
                                    <button className="apply-btn" onClick={handleApplyAndClose}>Apply</button>
                                </div>

                                {/* Search Bar */}
                                <div className="service-search-section">
                                    <div className="search-input-wrapper">
                                        <span className="search-icon">🔍</span>
                                        <input 
                                            type="text"
                                            placeholder="Search For Services"
                                            value={servicesSearchTerm}
                                            onChange={(e) => setServicesSearchTerm(e.target.value)}
                                            className="service-search-input"
                                        />
                                    </div>
                                </div>
                                
                                {/* Popular Services List */}
                                {filteredPopularServices.length > 0 && (
                                    <div className="feature-section service-section">
                                        <p className="service-list-title">Popular services</p>
                                        <div className="service-list checkbox-group">
                                            {filteredPopularServices.map(service => (
                                                <CheckboxOption 
                                                    key={service}
                                                    label={service}
                                                    checked={selectedServices.includes(service)}
                                                    onChange={handleServiceChange}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* All Services List */}
                                <div className="feature-section service-section">
                                    <p className="service-list-title">
                                        {servicesSearchTerm ? 'Search results' : 'All services'}
                                    </p>
                                    <div className="service-list checkbox-group">
                                        {filteredAllServices.map(service => (
                                            <CheckboxOption 
                                                key={service}
                                                label={service}
                                                checked={selectedServices.includes(service)}
                                                onChange={handleServiceChange}
                                            />
                                        ))}
                                    </div>
                                </div>

                            </div>
                        )}
                    </div>
                    
                    {/* 4. FEATURES DROPDOWN */}
                    <div className="filter-group features-dropdown-wrapper">
                        <div 
                            className={`filter-dropdown-trigger ${openDropdown === 'features' ? 'open' : ''}`}
                            onClick={() => handleToggleDropdown('features')}
                        >
                            <span>Features</span>
                            <span className="arrow">^</span>
                        </div>

                        {openDropdown === 'features' && (
                            <div className="features-dropdown-content">
                                <div className="features-header">
                                    <span className="features-title">Features</span>
                                    <span className="clear-all" onClick={handleClearFeatures}>Clear all</span>
                                    <button className="apply-btn" onClick={handleApplyAndClose}>Apply</button>
                                </div>

                                {/* Gender Filter */}
                                <div className="feature-section gender-section">
                                    <div className="feature-header" onClick={handleGenderToggle}>
                                        <span>Gender</span>
                                        <span className="feature-value gender-toggle"> 
                                            {selectedGender.charAt(0).toUpperCase() + selectedGender.slice(1)}
                                        </span>
                                    </div>
                                </div>

                                {/* Age Filter (Slider) */}
                                <div className="feature-section age-section">
                                    <div className="feature-header">
                                        <span>Age</span>
                                        <span className="feature-value">{selectedAgeRange.min} - {selectedAgeRange.max}</span>
                                    </div>
                                    <div className="feature-body slider-body">
                                        <AgeRangeSlider 
                                            range={selectedAgeRange}
                                            min={18}
                                            max={60} 
                                            onChange={handleAgeChange}
                                        />
                                        <div className="slider-value-display">
                                            <span>{selectedAgeRange.min}</span>
                                            <span>{selectedAgeRange.max}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Body Type Filter */}
                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Body type</span>
                                        <span className="feature-value">{selectedBodyType}</span>
                                    </div>
                                    <div className="feature-body">
                                        <select 
                                            value={selectedBodyType} 
                                            onChange={(e) => setSelectedBodyType(e.target.value)}
                                            className="feature-select-dropdown"
                                        >
                                            {uniqueBodyTypes.map(type => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                
                                {/* Hair Colour Filter */}
                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Hair colour</span>
                                        <span className="feature-value">{selectedHairColour}</span>
                                    </div>
                                    <div className="feature-body">
                                        <select 
                                            value={selectedHairColour} 
                                            onChange={(e) => setSelectedHairColour(e.target.value)}
                                            className="feature-select-dropdown"
                                        >
                                            {uniqueHairColours.map(color => (
                                                <option key={color} value={color}>{color}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* 5. CATEGORIES DROPDOWN */}
                    <div className="filter-group categories-dropdown-wrapper">
                        <div 
                            className={`filter-dropdown-trigger ${openDropdown === 'categories' ? 'open' : ''}`}
                            onClick={() => handleToggleDropdown('categories')}
                        >
                            <span>Categories</span>
                            <span className="arrow">^</span>
                        </div>

                        {openDropdown === 'categories' && (
                            <div className="features-dropdown-content categories-dropdown-content">
                                <div className="features-header">
                                    <span className="features-title">Categories</span>
                                    <span className="clear-all" onClick={handleClearCategories}>Clear all</span>
                                    <button className="apply-btn" onClick={handleApplyAndClose}>Apply</button>
                                </div>

                                {/* Meeting Point Filter (Radio Buttons) */}
                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Meeting point</span>
                                        <span className="feature-value">{selectedMeetingPoint}</span>
                                    </div>
                                    <div className="feature-body radio-group">
                                        {CATEGORIES_DATA.meetingPoints.map(point => (
                                            <RadioOption 
                                                key={point}
                                                label={point}
                                                name="meetingPoint"
                                                checkedValue={selectedMeetingPoint}
                                                onChange={setSelectedMeetingPoint}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Type Filter (Radio Buttons) */}
                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Type</span>
                                        <span className="feature-value">{selectedType}</span>
                                    </div>
                                    <div className="feature-body radio-group">
                                        {CATEGORIES_DATA.types.map(type => (
                                            <RadioOption 
                                                key={type}
                                                label={type}
                                                name="type"
                                                checkedValue={selectedType}
                                                onChange={setSelectedType}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* 6. EXTRA CONTENT DROPDOWN */}
                    <div className="filter-group extra-content-dropdown-wrapper">
                        <div 
                            className={`filter-dropdown-trigger ${openDropdown === 'extraContent' ? 'open' : ''}`}
                            onClick={() => handleToggleDropdown('extraContent')}
                        >
                            <span>Extra content</span>
                            <span className="arrow">^</span>
                        </div>

                        {openDropdown === 'extraContent' && (
                            <div className="features-dropdown-content extra-content-dropdown-content">
                                <div className="features-header">
                                    <span className="features-title">Extra Content</span>
                                    <span className="clear-all" onClick={handleClearExtraContent}>Clear all</span>
                                    <button className="apply-btn" onClick={handleApplyAndClose}>Apply</button>
                                </div>

                                {/* Has a Gallery Filter */}
                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Has a Gallery</span>
                                        <span className="feature-value">{selectedHasGallery}</span>
                                    </div>
                                    <div className="feature-body radio-group">
                                        {EXTRA_CONTENT_DATA.gallery.map(option => (
                                            <RadioOption 
                                                key={option}
                                                label={option}
                                                name="hasGallery"
                                                checkedValue={selectedHasGallery}
                                                onChange={setSelectedHasGallery}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Has Video(s) Filter */}
                                <div className="feature-section">
                                    <div className="feature-header">
                                        <span>Has Video(s)</span>
                                        <span className="feature-value">{selectedHasVideos}</span>
                                    </div>
                                    <div className="feature-body radio-group">
                                        {EXTRA_CONTENT_DATA.videos.map(option => (
                                            <RadioOption 
                                                key={option}
                                                label={option}
                                                name="hasVideos"
                                                checkedValue={selectedHasVideos}
                                                onChange={setSelectedHasVideos}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                </div> /* End filters-container */
            )}


            <div className="profile-cards-grid">
                {filteredUsers.map((user) => (
                    <ProfileCard
                        key={user.id}
                        name={user.name}
                        location={user.location}
                        imageUrl={user.imageUrl[0]}
                        aboutMe={user.aboutMe}
                        hourlyRate={user.hourlyRate}
                        isVerified={Math.random() > 0.5}
                    />
                ))}
                {/* Placeholder for the ad card */}
                {selectedGender === 'female' && (
                    <ProfileCard 
                        name="Party Ad" 
                        location="Kings Cross" 
                        imageUrl="https://via.placeholder.com/300x350/FF69B4/FFFFFF?text=Party+Ad+Background" 
                        isPartyCard={true} 
                    />
                )}
            </div>
        </div>
    );
};

export default UserListPage;