
import React from 'react';

interface HeroSectionProps {
  onGetStartedClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onGetStartedClick }) => {
  return (
    <section 
      className="relative bg-saylani-light-bg text-center py-20 md:py-32"
      style={{ backgroundImage: 'url("https://picsum.photos/1600/900?grayscale&blur=2")' }}
    >
      <div className="absolute inset-0 bg-saylani-blue opacity-70"></div>
      <div className="relative container mx-auto px-6 z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 animate-fade-in-down">
          Register for Saylani IT Courses Easily!
        </h2>
        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8 animate-fade-in-up">
          Use our automated process to register for your favorite IT courses — quick, simple, and paperless!
        </p>
        <button
          onClick={onGetStartedClick}
          className="bg-saylani-green hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
