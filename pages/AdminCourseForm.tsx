
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Course } from '../types';

interface AdminCourseFormProps {
  courses: Course[];
  onUpdateCourses: (courses: Course[]) => void;
}

const AdminCourseForm: React.FC<AdminCourseFormProps> = ({ courses, onUpdateCourses }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEdit = !!id;

  const [formData, setFormData] = useState<Course>({
    id: '',
    title: '',
    description: '',
    longDescription: '',
    duration: '',
    level: 'Beginner',
    instructor: '',
    modules: [],
    skills: [],
    image: 'https://images.unsplash.com/photo-1551288049-bbda646267aa?auto=format&fit=crop&q=80&w=1000'
  });

  const [moduleInput, setModuleInput] = useState('');
  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    if (isEdit) {
      const existing = courses.find(c => c.id === id);
      if (existing) {
        setFormData(existing);
      } else {
        navigate('/admin');
      }
    }
  }, [id, isEdit, courses, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let updatedCourses: Course[];
    
    if (isEdit) {
      updatedCourses = courses.map(c => c.id === id ? formData : c);
    } else {
      const newCourse = {
        ...formData,
        id: formData.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now()
      };
      updatedCourses = [...courses, newCourse];
    }

    onUpdateCourses(updatedCourses);
    navigate('/admin');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const addModule = () => {
    if (moduleInput.trim()) {
      setFormData({ ...formData, modules: [...formData.modules, moduleInput.trim()] });
      setModuleInput('');
    }
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link to="/admin" className="text-sm font-bold text-sky-600 hover:underline mb-4 inline-block">
          &larr; Back to Dashboard
        </Link>
        <h1 className="text-3xl font-black text-slate-900">{isEdit ? 'Edit Course' : 'Add New Course'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100 space-y-8">
        {/* Level Selection Section */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Course Level</label>
          <div className="grid grid-cols-3 gap-4">
            {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setFormData({ ...formData, level: lvl as any })}
                className={`py-3 rounded-xl font-bold text-sm transition-all border ${
                  formData.level === lvl 
                  ? 'bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-100' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-2">
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Course Title</label>
            <input
              required
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
              placeholder="e.g. Master Data Analytics"
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Instructor Name</label>
            <input
              required
              type="text"
              value={formData.instructor}
              onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
              placeholder="Instructor Name"
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Duration</label>
            <input
              required
              type="text"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
              placeholder="e.g. 12 Weeks"
            />
          </div>
        </div>

        {/* Image Upload Option */}
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Course Banner Image</label>
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-full md:w-48 h-32 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden relative group">
              <img src={formData.image} className="w-full h-full object-cover" alt="Course Preview" />
              <button 
                type="button" 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center font-bold text-xs"
              >
                Change Image
              </button>
            </div>
            <div className="flex-grow w-full">
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden" 
                accept="image/*"
              />
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full md:w-auto px-6 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-200 transition-all text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Upload Course Image
              </button>
              <p className="mt-2 text-xs text-slate-400">Recommended: High quality JPG/PNG, 16:9 aspect ratio</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Short Description</label>
          <textarea
            required
            rows={2}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all resize-none"
            placeholder="A brief catchphrase for the course card"
          ></textarea>
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Full Description</label>
          <textarea
            required
            rows={5}
            value={formData.longDescription}
            onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all resize-none"
            placeholder="Detailed course content and goals"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Modules</label>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={moduleInput}
                onChange={(e) => setModuleInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addModule())}
                className="flex-grow px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Add module name..."
              />
              <button
                type="button"
                onClick={addModule}
                className="px-4 py-3 bg-slate-900 text-white font-bold rounded-xl"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.modules.map((m, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium">
                  {m}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, modules: formData.modules.filter((_, idx) => idx !== i) })}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Skills Covered</label>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                className="flex-grow px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="e.g. SQL, Python"
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-4 py-3 bg-slate-900 text-white font-bold rounded-xl"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.skills.map((s, i) => (
                <span key={i} className="inline-flex items-center gap-2 px-3 py-1.5 bg-sky-50 text-sky-600 rounded-lg text-xs font-black uppercase border border-sky-100">
                  {s}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, skills: formData.skills.filter((_, idx) => idx !== i) })}
                    className="text-sky-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-sky-600 text-white font-black py-5 rounded-2xl hover:bg-sky-700 transition-all shadow-xl shadow-sky-100 uppercase tracking-widest"
        >
          {isEdit ? 'Save Changes' : 'Create Course'}
        </button>
      </form>
    </div>
  );
};

export default AdminCourseForm;
