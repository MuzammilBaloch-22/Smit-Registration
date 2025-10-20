
import React from 'react';
import { ChatIcon, FormIcon, CardIcon } from './Icons';
import type { Step } from '../types';


interface HowToApplySectionProps {
    onStartRegistrationClick: () => void;
}

const steps: Step[] = [
  {
    title: 'Open Assistant',
    description: 'Start by opening the registration assistant located just below this section.',
    icon: <ChatIcon className="h-12 w-12 text-saylani-green" />,
  },
  {
    title: 'Provide Details',
    description: 'Fill in your personal information and select the course you wish to enroll in.',
    icon: <FormIcon className="h-12 w-12 text-saylani-green" />,
  },
  {
    title: 'Receive Your Card',
    description: 'Once submitted, you will receive a digital registration card delivered to your email.',
    icon: <CardIcon className="h-12 w-12 text-saylani-green" />,
  },
];

const StepCard: React.FC<{ step: Step; index: number }> = ({ step, index }) => (
  <div className="flex flex-col items-center text-center p-6">
    <div className="bg-saylani-green bg-opacity-10 rounded-full p-4 mb-4">
      {step.icon}
    </div>
    <h3 className="text-xl font-bold text-saylani-blue mb-2">Step {index + 1}: {step.title}</h3>
    <p className="text-gray-600 max-w-xs">{step.description}</p>
  </div>
);


const HowToApplySection: React.FC<HowToApplySectionProps> = ({ onStartRegistrationClick }) => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-saylani-blue mb-12">
          How to Apply
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 hidden md:block">
                <svg width="100%" height="2">
                    <line x1="15%" y1="0" x2="85%" y2="0" stroke="#d1d5db" strokeWidth="2" strokeDasharray="8 8"/>
                </svg>
            </div>
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
        <div className="text-center mt-12">
             <button
          onClick={onStartRegistrationClick}
          className="bg-saylani-blue hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
        >
          Start Registration Now
        </button>
        </div>
      </div>
    </section>
  );
};

export default HowToApplySection;
