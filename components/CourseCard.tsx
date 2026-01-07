
import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-center text-xs font-bold text-sky-600 mb-2 uppercase tracking-widest">
          <span>{course.duration}</span>
          <span className="mx-2 text-slate-300">•</span>
          <span>By {course.instructor}</span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-slate-600 text-sm line-clamp-2 mb-6 leading-relaxed">
          {course.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {course.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="text-[10px] font-bold bg-slate-50 text-slate-500 px-2.5 py-1 rounded-md border border-slate-100 uppercase">
              {skill}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between border-t border-slate-50 pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Registration Open</span>
            <span className="text-sm font-black text-slate-900">Immediate Start</span>
          </div>
          <Link 
            to={`/courses/${course.id}`}
            className="text-sky-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
          >
            Learn More
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
