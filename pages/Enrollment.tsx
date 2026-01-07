
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Course } from '../types';

interface EnrollmentProps {
  courses: Course[];
}

const Enrollment: React.FC<EnrollmentProps> = ({ courses }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    background: '',
    whyJoin: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!course) {
      navigate('/courses');
    }
  }, [course, navigate]);

  if (!course) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Auto redirect after success
      setTimeout(() => navigate('/'), 5000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center border border-white/40 animate-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Application Received!</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Thank you for applying to the <span className="font-bold text-sky-600">{course.title}</span>. 
            An admissions counselor will review your profile and contact you within 24 hours.
          </p>
          <Link 
            to="/" 
            className="inline-block bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all"
          >
            Back to Home
          </Link>
          <p className="mt-6 text-xs text-slate-400">Redirecting you to home page shortly...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Information Column */}
          <div className="space-y-12">
            <div>
              <Link to={`/courses/${course.id}`} className="text-sky-600 font-bold text-sm flex items-center gap-2 mb-8 hover:underline">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Course Details
              </Link>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
                Begin Your Journey in <br/><span className="text-sky-600">Data Excellence.</span>
              </h1>
              <p className="text-lg text-slate-600 font-medium">
                You're applying for: <span className="text-slate-900 font-bold">{course.title}</span>
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white shadow-md rounded-2xl flex items-center justify-center flex-shrink-0 text-sky-600 font-black">1</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Fill out the form</h4>
                  <p className="text-sm text-slate-500">Provide your basic details and professional background.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white shadow-md rounded-2xl flex items-center justify-center flex-shrink-0 text-sky-600 font-black">2</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Short Interview</h4>
                  <p className="text-sm text-slate-500">A quick 15-minute call to ensure the curriculum aligns with your goals.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white shadow-md rounded-2xl flex items-center justify-center flex-shrink-0 text-sky-600 font-black">3</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Get Started</h4>
                  <p className="text-sm text-slate-500">Receive your access credentials and start learning immediately.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500 blur-[80px] opacity-20"></div>
               <p className="text-sky-400 font-black uppercase text-xs tracking-widest mb-4 italic">Alumni Success</p>
               <p className="text-lg font-medium leading-relaxed mb-6">
                 "SkillX didn't just teach me tools; they taught me how to think like a Lead Data Engineer. Within 3 months of graduation, I secured a role at a top-tier fintech firm."
               </p>
               <div className="flex items-center gap-4">
                 <img src="https://picsum.photos/seed/grad/60/60" className="w-10 h-10 rounded-full border-2 border-slate-700" alt="" />
                 <div>
                   <p className="font-bold text-sm">Marcus Thompson</p>
                   <p className="text-xs text-slate-500">Senior Data Analyst @ FinNext</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-white/40">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Full Name</label>
                <input
                  required
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium"
                  placeholder="e.g. Jane Smith"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Current Professional Background</label>
                <select
                  required
                  value={formData.background}
                  onChange={(e) => setFormData({...formData, background: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium"
                >
                  <option value="">Select your background</option>
                  <option value="student">Student / Recent Graduate</option>
                  <option value="analyst">Junior Data Analyst</option>
                  <option value="developer">Software Developer</option>
                  <option value="management">Project Management</option>
                  <option value="career-changer">Career Changer (Non-Tech)</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Why are you interested in this course?</label>
                <textarea
                  required
                  rows={4}
                  value={formData.whyJoin}
                  onChange={(e) => setFormData({...formData, whyJoin: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium resize-none"
                  placeholder="Tell us about your career goals..."
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-5 rounded-2xl font-black text-white text-lg transition-all shadow-xl ${
                    isSubmitting 
                    ? 'bg-slate-400 cursor-not-allowed' 
                    : 'bg-sky-600 hover:bg-sky-700 active:scale-95 shadow-sky-100'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing Application...
                    </span>
                  ) : (
                    'Submit Application'
                  )}
                </button>
                <p className="text-center text-[10px] text-slate-400 mt-4 uppercase font-bold tracking-[0.1em]">
                  Secure Registration • Data Protected • Response within 24h
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enrollment;
