// src/components/AgeRangeSlider.jsx
import React from 'react';
import '../styles/AgeRangeSlider.css'; // New CSS file for slider styles

const MIN_AGE = 18;
const MAX_AGE = 99; // Set a wider max range for the physical slider

const AgeRangeSlider = ({ range, onChange }) => {
    
    // Calculates the start (left) and width of the colored track fill
    const getRangeStyles = () => {
        const minPercent = ((range.min - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100;
        const maxPercent = ((range.max - MIN_AGE) / (MAX_AGE - MIN_AGE)) * 100;

        return {
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`
        };
    };

    // Handles changes for the MIN handle, preventing it from crossing the MAX handle
    const handleMinChange = (e) => {
        let value = parseInt(e.target.value);
        if (value >= range.max) {
            value = range.max - 1; 
        }
        onChange({ target: { name: 'min', value: value } });
    };

    // Handles changes for the MAX handle, preventing it from crossing the MIN handle
    const handleMaxChange = (e) => {
        let value = parseInt(e.target.value);
        if (value <= range.min) {
            value = range.min + 1;
        }
        onChange({ target: { name: 'max', value: value } });
    };

    return (
        <div className="range-slider-container">
            {/* Colored track between the two handles */}
            <div className="slider-track" style={getRangeStyles()}></div>

            {/* Input for the MINIMUM handle */}
            <input
                type="range"
                min={MIN_AGE}
                max={MAX_AGE}
                name="min"
                value={range.min}
                onChange={handleMinChange}
                className="range-min"
                aria-label={`Minimum age: ${range.min}`}
            />
            {/* Input for the MAXIMUM handle */}
            <input
                type="range"
                min={MIN_AGE}
                max={MAX_AGE}
                name="max"
                value={range.max}
                onChange={handleMaxChange}
                className="range-max"
                aria-label={`Maximum age: ${range.max}`}
            />
        </div>
    );
};

export default AgeRangeSlider;