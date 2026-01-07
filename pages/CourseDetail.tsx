
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Course } from '../types';

interface CourseDetailProps {
  courses: Course[];
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courses }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold">Course Not Found</h2>
        <Link to="/courses" className="text-sky-600 underline">Back to Courses</Link>
      </div>
    );
  }

  const handleEnrollClick = () => {
    navigate(`/enroll/${course.id}`);
  };

  return (
    <div className="pb-24">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-8 uppercase tracking-widest">
            <Link to="/courses" className="hover:text-white">Courses</Link>
            <span>/</span>
            <span className="text-sky-400">{course.title}</span>
          </nav>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                {course.title}
              </h1>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-12 mb-10">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest mb-1">Duration</p>
                  <p className="text-lg font-bold">{course.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest mb-1">Access</p>
                  <p className="text-lg font-bold">Lifetime</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest mb-1">Mentor</p>
                  <div className="flex items-center gap-2">
                    <img src="https://picsum.photos/seed/mentor/40/40" className="w-6 h-6 rounded-full" alt="" />
                    <p className="text-lg font-bold">{course.instructor}</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleEnrollClick}
                className="bg-sky-500 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-sky-600 transition-all shadow-xl shadow-sky-900/40"
              >
                Enroll Now
              </button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-sky-500 rounded-3xl blur-[100px] opacity-20"></div>
              <img src={course.image} alt={course.title} className="relative z-10 w-full rounded-3xl shadow-2xl border border-slate-700 max-h-[400px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <h2 className="text-2xl font-black text-slate-900 mb-6">Course Overview</h2>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
                {course.longDescription.split('\n\n').map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              
              <div className="mt-12">
                <h3 className="text-xl font-black text-slate-900 mb-6">Key Skills You Will Master</h3>
                <div className="flex flex-wrap gap-3">
                  {course.skills.map(skill => (
                    <div key={skill} className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-slate-700 font-semibold text-sm">
                      <svg className="w-4 h-4 text-sky-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
              <h2 className="text-2xl font-black text-slate-900 mb-8">Curriculum Roadmap</h2>
              <div className="space-y-4">
                {course.modules.map((module, idx) => (
                  <div key={idx} className="group border border-slate-100 rounded-2xl p-6 hover:border-sky-200 hover:bg-slate-50 transition-all cursor-default">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <span className="text-2xl font-black text-slate-200 group-hover:text-sky-200 transition-colors">0{idx + 1}</span>
                        <h4 className="font-bold text-slate-800 text-lg">{module}</h4>
                      </div>
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded group-hover:bg-sky-100 group-hover:text-sky-600 uppercase tracking-widest">Module</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100 sticky top-24">
              <h3 className="text-xl font-black text-slate-900 mb-6">What's Included</h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Lifetime access to recordings',
                  '2 Real-world Capstone Projects',
                  '30+ Hands-on SQL Exercises',
                  'Azure Subscription Access',
                  'Personalized Resume Review',
                  'Exclusive Discord Community'
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <div className="w-5 h-5 bg-sky-50 text-sky-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-slate-100">
                <p className="text-center text-slate-400 text-xs mb-4">Registration Open</p>
                <button 
                  onClick={handleEnrollClick}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-all"
                >
                  Apply Today
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
