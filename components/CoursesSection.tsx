
import React from 'react';
import { CodeIcon, DesignIcon, MobileIcon, DataIcon } from './Icons';
import type { Course } from '../types';

const courses: Course[] = [
  {
    title: 'Web Development',
    description: 'Master front-end and back-end technologies to build modern websites and applications.',
    icon: <CodeIcon className="h-12 w-12 text-saylani-green mb-4" />,
  },
  {
    title: 'Graphic Design',
    description: 'Unleash your creativity and learn the principles of design, branding, and digital art.',
    icon: <DesignIcon className="h-12 w-12 text-saylani-green mb-4" />,
  },
  {
    title: 'App Development',
    description: 'Build native and cross-platform mobile apps for Android and iOS devices.',
    icon: <MobileIcon className="h-12 w-12 text-saylani-green mb-4" />,
  },
  {
    title: 'Data Science',
    description: 'Dive into data analysis, machine learning, and AI to extract valuable insights.',
    icon: <DataIcon className="h-12 w-12 text-saylani-green mb-4" />,
  },
];

const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 text-center transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center">
    {course.icon}
    <h3 className="text-2xl font-bold text-saylani-blue mb-2">{course.title}</h3>
    <p className="text-gray-600">{course.description}</p>
  </div>
);

const CoursesSection: React.FC = () => {
  return (
    <section className="bg-saylani-light-bg py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-saylani-blue mb-12">
          Available Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
