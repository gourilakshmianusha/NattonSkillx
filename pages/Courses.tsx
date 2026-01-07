
import React from 'react';
import { Course } from '../types';
import CourseCard from '../components/CourseCard';

interface CoursesProps {
  courses: Course[];
}

const Courses: React.FC<CoursesProps> = ({ courses }) => {
  return (
    <div className="pb-24">
      <section className="py-20 border-b border-slate-200/50 backdrop-blur-sm bg-white/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Our Professional <br/><span className="text-sky-600">Curriculum</span></h1>
            <p className="text-slate-600 text-lg">
              Explore our range of certifications designed by industry leaders. Every course includes a personalized mentor, lifetime access to materials, and a verified graduation certificate.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center">
          {/* Course Grid - Now taking up full width since sidebar is removed */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.length > 0 ? (
              courses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white/50 backdrop-blur-md rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-500 font-bold">No courses available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
