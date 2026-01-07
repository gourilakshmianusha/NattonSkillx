
import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../types';
import CourseCard from '../components/CourseCard';

interface HomeProps {
  courses: Course[];
}

const Home: React.FC<HomeProps> = ({ courses }) => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-sky-100 rounded-full blur-[120px] opacity-50 -mr-24 -mt-24"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-100 rounded-full blur-[120px] opacity-30 -ml-24 -mb-24"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight mb-8">
              Future-Proof Your Career with <span className="gradient-text">Next-Gen Skills.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
              Join the elite data academy where we transform ambitious learners into industry-ready data masters. Specialized training in SQL, Azure, and modern AI tools.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/courses" 
                className="bg-sky-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-sky-700 transition-all shadow-xl hover:shadow-sky-200 active:scale-95 w-full sm:w-auto"
              >
                Explore Courses
              </Link>
              <Link 
                to="/about" 
                className="bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all w-full sm:w-auto"
              >
                Learn Our Story
              </Link>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
              <div className="font-bold text-slate-800 text-xl tracking-tighter">DATABRICKS</div>
              <div className="font-bold text-slate-800 text-xl tracking-tighter">MICROSOFT</div>
              <div className="font-bold text-slate-800 text-xl tracking-tighter">POWER BI</div>
              <div className="font-bold text-slate-800 text-xl tracking-tighter">SQL SERVER</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Graduates', value: '5,000+' },
              { label: 'Avg. Salary Hike', value: '45%' },
              { label: 'Live Projects', value: '20+' },
              { label: 'Satisfaction', value: '4.9/5' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-black text-sky-400 mb-2">{stat.value}</p>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-black text-sky-600 uppercase tracking-[0.2em] mb-4">Our Curriculum</h2>
            <h3 className="text-4xl font-black text-slate-900 tracking-tight">
              Specialized Mastery Tracks
            </h3>
          </div>
          <Link to="/courses" className="text-sky-600 font-bold hover:underline">View All Courses &rarr;</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.slice(0, 3).map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
          {courses.length < 3 && (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h4 className="font-bold text-slate-400">Advanced AI Ops</h4>
              <p className="text-slate-400 text-sm">Coming Soon - Winter 2024</p>
            </div>
          )}
        </div>
      </section>

      {/* Why SkillX */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" 
                alt="Learning Experience" 
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-sky-600 rounded-3xl -z-0"></div>
            </div>
            <div>
              <h2 className="text-sm font-black text-sky-600 uppercase tracking-[0.2em] mb-4">Why Natton SkillX</h2>
              <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-8">
                We Don't Just Teach.<br/>We Build Careers.
              </h3>
              <div className="space-y-6">
                {[
                  { title: 'Project-First Learning', desc: 'Build real-world data lakes and dashboarding systems from day one.' },
                  { title: 'Industry Expert Mentors', desc: 'Learn directly from seniors at Fortune 500 companies.' },
                  { title: 'AI-Enhanced Curriculum', desc: 'Master how to use GenAI tools to speed up your data analysis workflow.' },
                  { title: 'Career Acceleration', desc: 'Resume workshops, mock interviews, and direct networking opportunities.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-sky-100 text-sky-600 rounded-lg flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
