import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Clock, CheckCircle, Play, MessageSquare, Loader2, Award, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';
import { userAPI } from '../utils/api';
import { toast } from 'react-hot-toast';

const MyBatches = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('enrolled');
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await userAPI.getProfile();
        if (response.data.success) {
          setEnrolledCourses(response.data.enrolledCourses || []);
        }
      } catch (error) {
        toast.error('Failed to load your courses');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
    window.scrollTo(0, 0);
  }, []);

  const tabs = [
    { id: 'enrolled', label: 'In Progress', icon: Clock, count: enrolledCourses.length },
    { id: 'completed', label: 'Completed', icon: CheckCircle, count: 0 },
    { id: 'certificates', label: 'Certificates', icon: Award, count: 0 }
  ];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 pt-20">
        <Loader2 className="h-12 w-12 animate-spin text-red-600 mb-4" />
        <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Loading your workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pt-20">
      {/* Dashboard Header */}
      <div className="bg-slate-950 py-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-[-50%] right-[-10%] w-[60%] h-[150%] bg-red-600 rounded-full blur-[120px] opacity-20" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-red-400 border border-white/10 backdrop-blur-md mb-6">
                <Sparkles size={14} />
                <span>Student Dashboard</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Welcome back, <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-rose-400">{user?.name ?? 'Learner'}</span>
              </h1>
              <p className="text-lg text-slate-400 font-medium leading-relaxed">
                Pick up where you left off and track your learning journey.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex gap-4"
            >
              <div className="glass-premium border-white/10 rounded-2xl p-4 min-w-35">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Courses</p>
                <p className="text-3xl font-black text-white">{enrolledCourses.length}</p>
              </div>
              <div className="glass-premium border-white/10 rounded-2xl p-4 min-w-35">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Hours</p>
                <p className="text-3xl font-black text-white">0</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full flex flex-col">
        
        {/* Navigation Tabs */}
        <div className="flex gap-2 sm:gap-6 overflow-x-auto scrollbar-hide pb-4 mb-8 border-b border-slate-200/60">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 pb-4 text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive ? 'text-red-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <tab.icon size={18} className={isActive ? 'text-red-600' : 'text-slate-400'} />
                {tab.label}
                <span className={`ml-1.5 rounded-lg px-2 py-0.5 text-xs ${isActive ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500'}`}>
                  {tab.count}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="dashboard-tab"
                    className="absolute bottom-0 left-0 right-0 h-1 rounded-t-full bg-red-600"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === 'enrolled' && (
                <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                  {enrolledCourses.length > 0 ? (
                    enrolledCourses.map((course) => (
                      <div key={course._id} className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl hover:shadow-red-900/5 transition-all duration-300">
                        {/* Course Header/Image */}
                        <div className="relative aspect-video overflow-hidden bg-slate-900">
                          <img
                            src={course.image}
                            alt={course.title}
                            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
                            <button className="h-16 w-16 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
                              <Play size={24} className="ml-1" fill="currentColor" />
                            </button>
                          </div>
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-white border border-white/20">
                              {course.category}
                            </span>
                          </div>
                        </div>

                        {/* Course Body */}
                        <div className="p-6 flex flex-col flex-1">
                          <h3 className="text-xl font-black tracking-tight text-slate-900 mb-2 line-clamp-2">{course.title}</h3>
                          <p className="text-sm font-semibold text-slate-500 mb-6">Instructor: {course.instructor}</p>

                          {/* Progress bar */}
                          <div className="mt-auto">
                            <div className="flex items-center justify-between text-xs font-bold mb-2">
                              <span className="text-slate-500 uppercase tracking-wider">Progress</span>
                              <span className="text-slate-900">0%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-6">
                              <div className="h-full w-[0%] bg-red-600 rounded-full transition-all duration-1000" />
                            </div>

                            <div className="flex items-center gap-3">
                              <button className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
                                Resume <ArrowRight size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full py-20 flex flex-col items-center justify-center text-center bg-white rounded-3xl border border-slate-200/60 shadow-sm border-dashed">
                      <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mb-6 ring-1 ring-slate-100">
                        <BookOpen size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-2">No courses yet</h3>
                      <p className="text-slate-500 font-medium max-w-sm mb-8">Your learning journey hasn't started yet. Browse our catalog to find your first course.</p>
                      <Link to="/courses" className="btn-primary">
                        Browse Catalog
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'completed' && (
                <div className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-3xl border border-slate-200/60 shadow-sm border-dashed h-full min-h-100">
                  <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-6 ring-1 ring-emerald-100/50">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">No completions yet</h3>
                  <p className="text-slate-500 font-medium max-w-sm">Complete your first course to see your achievements and track your success here.</p>
                </div>
              )}

              {activeTab === 'certificates' && (
                <div className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-3xl border border-slate-200/60 shadow-sm border-dashed h-full min-h-100">
                  <div className="w-20 h-20 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-6 ring-1 ring-amber-100/50">
                    <Award size={32} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">No certificates earned</h3>
                  <p className="text-slate-500 font-medium max-w-sm">Finish courses and pass assessments to earn verified certificates of completion.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MyBatches;
