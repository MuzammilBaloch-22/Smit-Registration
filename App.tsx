
import React, { useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CoursesSection from './components/CoursesSection';
import HowToApplySection from './components/HowToApplySection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const coursesRef = useRef<HTMLDivElement>(null);
  const registrationRef = useRef<HTMLDivElement>(null);

  const scrollToCourses = () => {
    coursesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToRegistration = () => {
    registrationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white font-sans text-gray-800">
      <Header />
      <main>
        <HeroSection onGetStartedClick={scrollToCourses} />
        <div ref={coursesRef}>
          <CoursesSection />
        </div>
        <HowToApplySection onStartRegistrationClick={scrollToRegistration} />
        {/* RegistrationAssistant section removed */}
      </main>
      <Footer />
    </div>
  );
};

export default App;
