
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import AdminCourseForm from './pages/AdminCourseForm';
import Enrollment from './pages/Enrollment';
import AiAssistant from './components/AiAssistant';
import { COURSES as INITIAL_COURSES } from './constants';
import { Course, User } from './types';

// Fix: Updated ProtectedRoute props to use optional children and any type for currentUser to resolve typing conflicts in route definitions
const ProtectedRoute = ({ children, currentUser }: { children?: React.ReactNode; currentUser: any }) => {
  if (!currentUser) return <Navigate to="/login" />;
  return <>{children}</>;
};

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Initialize data from localStorage
  useEffect(() => {
    const savedCourses = localStorage.getItem('skillx_courses');
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    } else {
      setCourses(INITIAL_COURSES);
      localStorage.setItem('skillx_courses', JSON.stringify(INITIAL_COURSES));
    }

    const savedUser = localStorage.getItem('skillx_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleUpdateCourses = (newCourses: Course[]) => {
    setCourses(newCourses);
    localStorage.setItem('skillx_courses', JSON.stringify(newCourses));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('skillx_user');
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen relative overflow-hidden">
        {/* Unique Background Decorative Blobs */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="bg-blob absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-sky-400"></div>
          <div className="bg-blob absolute bottom-[-10%] right-[-5%] w-[35vw] h-[35vw] rounded-full bg-indigo-400"></div>
          <div className="bg-blob absolute top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-rose-300 opacity-[0.08]"></div>
          <div className="bg-blob absolute bottom-[20%] left-[10%] w-[25vw] h-[25vw] rounded-full bg-violet-400 opacity-[0.1]"></div>
        </div>

        <Navbar currentUser={currentUser} onLogout={handleLogout} />
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home courses={courses} />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses courses={courses} />} />
            <Route path="/courses/:id" element={<CourseDetail courses={courses} />} />
            <Route path="/enroll/:id" element={<Enrollment courses={courses} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login onLogin={setCurrentUser} />} />
            <Route path="/signup" element={<Signup onSignup={setCurrentUser} />} />
            
            {/* Admin Routes using ProtectedRoute with explicit currentUser prop */}
            <Route path="/admin" element={
              <ProtectedRoute currentUser={currentUser}>
                <AdminDashboard courses={courses} onUpdateCourses={handleUpdateCourses} />
              </ProtectedRoute>
            } />
            <Route path="/admin/add" element={
              <ProtectedRoute currentUser={currentUser}>
                <AdminCourseForm courses={courses} onUpdateCourses={handleUpdateCourses} />
              </ProtectedRoute>
            } />
            <Route path="/admin/edit/:id" element={
              <ProtectedRoute currentUser={currentUser}>
                <AdminCourseForm courses={courses} onUpdateCourses={handleUpdateCourses} />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <Footer />
        <AiAssistant />
      </div>
    </Router>
  );
};

export default App;
