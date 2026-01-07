
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Course } from '../types';

interface EnrollmentProps {
  courses: Course[];
}

const Enrollment: React.FC<EnrollmentProps> = ({ courses }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // CONFIGURATION: 
  // 1. Replace 'YOUR_FORM_ID' with the long ID in your Google Form URL
  // 2. Replace the 'entry.xxxx' values with the ones from your Form's "Inspect" tool
  const GOOGLE_FORM_ID = "1FAIpQLSfD_YOUR_FORM_ID_HERE"; 
  const GOOGLE_FORM_ACTION_URL = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`;
  
  const ENTRY_IDS = {
    fullName: "entry.123456789",    // Replace with your 'Full Name' field ID
    email: "entry.987654321",       // Replace with your 'Email' field ID
    phone: "entry.111111111",       // Replace with your 'Phone' field ID
    background: "entry.222222222",  // Replace with your 'Background' field ID
    whyJoin: "entry.333333333",      // Replace with your 'Message' field ID
    courseTitle: "entry.444444444"  // Optional field to track the course name
  };

  // Google Sheet URL for final redirection
  const GOOGLE_SHEET_URL = "https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit";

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
    // We allow the natural form submission to happen to the hidden iframe
    setIsSubmitting(true);
    
    // Since the form is submitting to the iframe, we wait 2 seconds 
    // to assume completion and then show our success UI/Redirect
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Redirect to the Google Sheet after showing the success state
      setTimeout(() => {
        window.location.href = GOOGLE_SHEET_URL;
      }, 3000);
    }, 2000);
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
          <h2 className="text-3xl font-black text-slate-900 mb-4">Registration Sent!</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Your details for <span className="font-bold text-sky-600">{course.title}</span> have been recorded in the system.
          </p>
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 h-full bg-sky-500 animate-[loading_3s_linear]"></div>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Opening Live Data Log...</p>
          </div>
          <style>{`
            @keyframes loading {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-12">
      {/* Hidden iframe that handles the Google Form submission to bypass CORS */}
      <iframe 
        name="hidden_iframe" 
        id="hidden_iframe" 
        style={{ display: 'none' }} 
        ref={iframeRef}
      ></iframe>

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
                Start Your Journey <br/><span className="text-sky-600">Today.</span>
              </h1>
              <p className="text-lg text-slate-600 font-medium">
                Applying for: <span className="text-slate-900 font-bold">{course.title}</span>
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white shadow-md rounded-2xl flex items-center justify-center flex-shrink-0 text-sky-600 font-black">1</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Live Entry</h4>
                  <p className="text-sm text-slate-500">Your information is sent directly to the linked Google Sheet.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white shadow-md rounded-2xl flex items-center justify-center flex-shrink-0 text-sky-600 font-black">2</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Verify Status</h4>
                  <p className="text-sm text-slate-500">We redirect you to the Sheet so you can verify your name is on the list.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500 blur-[80px] opacity-20"></div>
               <p className="text-sky-400 font-black uppercase text-xs tracking-widest mb-4 italic">Note</p>
               <p className="text-sm font-medium leading-relaxed opacity-70">
                 The redirection ensures transparency. You can see your record added in real-time as per the submission date.
               </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-white/40">
            {/* The form action and target are critical here */}
            <form 
              action={GOOGLE_FORM_ACTION_URL} 
              method="POST" 
              target="hidden_iframe" 
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Full Name</label>
                <input
                  required
                  type="text"
                  name={ENTRY_IDS.fullName} // Correct entry ID for name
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
                    name={ENTRY_IDS.email}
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
                    name={ENTRY_IDS.phone}
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Current Background</label>
                <select
                  required
                  name={ENTRY_IDS.background}
                  value={formData.background}
                  onChange={(e) => setFormData({...formData, background: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium"
                >
                  <option value="">Select your background</option>
                  <option value="Student">Student / Recent Graduate</option>
                  <option value="Professional">Working Professional</option>
                  <option value="Career Changer">Career Changer</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500">Personal Note</label>
                <textarea
                  required
                  rows={4}
                  name={ENTRY_IDS.whyJoin}
                  value={formData.whyJoin}
                  onChange={(e) => setFormData({...formData, whyJoin: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all font-medium resize-none"
                  placeholder="Anything you'd like us to know..."
                ></textarea>
              </div>

              {/* Hidden field for course title */}
              <input type="hidden" name={ENTRY_IDS.courseTitle} value={course.title} />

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
                      Processing Entry...
                    </span>
                  ) : (
                    'Enroll & Open Log'
                  )}
                </button>
                <p className="text-center text-[10px] text-slate-400 mt-4 uppercase font-bold tracking-[0.1em]">
                  Real-time Google Sheet Synchronization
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
