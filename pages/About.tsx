
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Dynamic Hero Section with Course-Themed Image */}
      <section className="relative bg-slate-900 py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bbda646267aa?auto=format&fit=crop&q=80&w=1600" 
            alt="Data Analytics Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white">Our Mission: Democratizing <br/><span className="text-sky-400">High-End Tech Mastery</span></h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto font-medium">
            Founded on the principle that elite technical education shouldn't be reserved for the few, NATTON SkillX is dedicated to bridging the talent gap in the modern data economy.
          </p>
        </div>
      </section>

      {/* Philosophy Section with Contextual Imagery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 border border-white/40 relative z-20">
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-black text-sky-600 uppercase tracking-[0.2em] mb-4">The NATTON Philosophy</h2>
              <h3 className="text-3xl font-black text-slate-900 mb-6 leading-tight">Closing the <span className="text-sky-600">Practicality Gap</span> in Data Education.</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed font-medium">
                <p>
                  In an era where technology evolves faster than traditional university curricula, we identified a critical failure point: Most learners know the theory, but fail when faced with a messy, real-world Azure subscription or a complex SQL migration.
                </p>
                <p>
                  NATTON SkillX was born to solve this. Our "X" represents the multiplier effect we aim to bring to your career—combining deep technical skill with the strategic growth mindset required to lead in the age of AI.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-6 bg-sky-50 rounded-2xl border border-sky-100">
                <p className="text-2xl font-black text-sky-600 mb-1">98%</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Practical Application</p>
              </div>
              <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                <p className="text-2xl font-black text-indigo-600 mb-1">24/7</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Expert Support</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-sky-500/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&q=80&w=800" 
              alt="Team Collaborating on Data" 
              className="relative z-10 w-full h-full object-cover rounded-[2.5rem] shadow-xl border-4 border-white"
            />
          </div>
        </div>
      </div>

      {/* Curriculum Visuals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-sm font-black text-sky-600 uppercase tracking-[0.2em] mb-4">Inside the Curriculum</h2>
          <h3 className="text-4xl font-black text-slate-900 tracking-tight">Tools of the Modern <span className="text-sky-600">Data Master</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800" 
              alt="Cloud Infrastructure" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h4 className="text-xl font-black mb-2">Cloud Engineering</h4>
              <p className="text-slate-300 text-sm font-medium leading-relaxed">Scaling data lakes and managing enterprise-grade Azure architectures.</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=800" 
              alt="Data Visualization" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h4 className="text-xl font-black mb-2">Business Intelligence</h4>
              <p className="text-slate-300 text-sm font-medium leading-relaxed">Transforming complex datasets into high-impact visual narratives with PowerBI.</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800" 
              alt="Machine Learning" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h4 className="text-xl font-black mb-2">AI-Driven Insights</h4>
              <p className="text-slate-300 text-sm font-medium leading-relaxed">Leveraging generative AI to accelerate SQL optimization and predictive modeling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team with Refined Imagery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-slate-900">The Minds Behind <span className="text-sky-600">The Mission</span></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { name: 'Dr. Sarah Chen', role: 'Head of Data Engineering', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600' },
            { name: 'James Wilson', role: 'Lead Azure Architect', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600' },
            { name: 'Elena Rodriguez', role: 'UX of Education Lead', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600' },
          ].map((member) => (
            <div key={member.name} className="group">
              <div className="relative mb-6 overflow-hidden rounded-3xl aspect-square shadow-lg">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>
              <h4 className="text-xl font-black text-slate-900">{member.name}</h4>
              <p className="text-sky-600 font-bold uppercase text-xs tracking-widest">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
