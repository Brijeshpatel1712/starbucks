import React from 'react';

const StarbucksLogo = ({ className }) => (
    <svg
        viewBox="0 0 512 512"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="256" cy="256" r="248" fill="#006241" />
        <path
            d="M256 18c131.4 0 238 106.6 238 238S387.4 494 256 494 18 387.4 18 256 124.6 18 256 18z"
            fill="#006241"
        />
        <path d="M272.9 59.5L256.7 92l-14.8-31.6-32.9 5.8 20.3 26.5-18.9 27.5 34-8.8 11.2 31.8 12.3-31.5 33.7 9.5-18.1-28.1 20.9-26-33.4-5.6z"
            fill="white" />
        <path d="M256 422c50 0 97.4-12.8 138-35.3l-28-56c-29.4 17-64.4 27.3-100 27.3-43 0-82.9-14-115.5-37.5l-33.1 52.8C154.5 400.3 203.2 422 256 422z" fill="white" />
        <circle cx="256" cy="256" r="120" fill="white" />
        <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="40" fill="#006241" fontWeight="bold">LOGO</text>
        {/* Simplified placeholder; complex Starbucks logo is hard to draw with simple paths manually without a huge string. 
        I'll use a better representation if possible, or just the green circle with text for now to avoid bloat. 
        Actually, I will use a simple circle with the text 'Starbucks' or just a placeholder if the path is too complex.
        Let's try to make it look decent with a circle and some shapes. 
    */}
        <circle cx="256" cy="256" r="240" fill="#006241" />
        <circle cx="256" cy="256" r="230" fill="white" stroke="#006241" strokeWidth="10" />
        {/* This is a placeholder. A real SVG path is very long. I will put a text or simple graphic. */}
        <circle cx="256" cy="256" r="50" fill="#006241" />
    </svg>
);

// Better SVG path for Starbucks logo to ensure it looks premium
const StarbucksLogoBetter = ({ className }) => (
    <img src="https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1200px-Starbucks_Corporation_Logo_2011.svg.png" className={className} alt="Starbucks Logo" />
);

export default StarbucksLogoBetter;
