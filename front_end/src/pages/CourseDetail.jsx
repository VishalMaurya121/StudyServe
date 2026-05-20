import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Users,
  Clock,
  BarChart3,
  Award,
  MessageSquare,
  ArrowLeft,
  Share2,
  Heart,
  Loader2,
  CheckCircle,
  ChevronRight,
  PlayCircle,
  BookOpen,
  Zap,
} from 'lucide-react';
import Footer from '../components/Footer';
import VideoPlayer from '../components/VideoPlayer';
import { courseAPI, userAPI, videoAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videosLoading, setVideosLoading] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const response = await courseAPI.getById(id);
        if (response.data.success) {
          setCourse(response.data.data);
        }
      } catch (error) {
        toast.error('Failed to fetch course details');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const fetchVideos = async () => {
      try {
        setVideosLoading(true);
        const response = await videoAPI.getByCourse(id);
        if (response.data.success) {
          setVideos(response.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch videos:', error);
      } finally {
        setVideosLoading(false);
      }
    };

    fetchCourse();
    fetchVideos();
    window.scrollTo(0, 0);
  }, [id]);

  const handleEnroll = async () => {
    if (!user) {
      toast.error('Please login to enroll');
      navigate('/login');
      return;
    }

    try {
      setIsEnrolling(true);
      const response = await userAPI.enrollCourse(id);
      if (response.data.success) {
        toast.success('Successfully enrolled!');
        navigate('/my-batches');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enrollment failed');
    } finally {
      setIsEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="h-12 w-12 animate-spin text-red-600 mb-4" />
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
          Loading course details...
        </p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm text-center max-w-lg w-full">
          <h2 className="text-3xl font-black text-slate-900 mb-3">Course not found</h2>
          <p className="text-slate-600 mb-6">
            The course you’re looking for may have been removed or is unavailable.
          </p>
          <Link
            to="/courses"
            className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700"
          >
            Back to all courses
          </Link>
        </div>
      </div>
    );
  }

  const reviews_data = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      date: '2024-12-01',
      text: 'Excellent course! Jane is a great instructor and the content is very well organized. I landed a job 2 months after completing this.',
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    {
      name: 'Michael Chen',
      rating: 5,
      date: '2024-11-28',
      text: "One of the best courses I've taken. Highly recommend it! The practical projects were incredibly helpful for my portfolio.",
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      name: 'Emily Rodriguez',
      rating: 4,
      date: '2024-11-25',
      text: 'Great course with practical examples. A few advanced topics could have been covered in more depth, but overall fantastic value.',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
  ];

  const tabs = ['overview', 'curriculum', 'reviews'];

  return (
    <div className="w-full min-h-screen flex flex-col pt-20 bg-[radial-gradient(circle_at_top,_#ffffff_0%,_#f8fafc_42%,_#eef2f7_100%)]">
      <div className="sticky top-20 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-red-600"
          >
            <ArrowLeft size={16} />
            Back to Courses
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-400 min-w-0">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 shrink-0">
              {course.category}
            </span>
            <ChevronRight size={14} className="shrink-0" />
            <span className="truncate text-slate-800 max-w-[260px]">{course.title}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          <div className="lg:w-[66%] flex flex-col gap-8">
            <div className="relative overflow-hidden rounded-[28px] bg-slate-950 aspect-video border border-white/10 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] group">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-transparent" />

              <div className="absolute top-5 left-5 flex items-center gap-3">
                <span className="rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                  Featured Course
                </span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <button className="h-20 w-20 rounded-full bg-white/15 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-red-600">
                  <PlayCircle size={38} className="ml-1" />
                </button>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-black/30 backdrop-blur-md px-4 py-2 text-sm font-medium text-white border border-white/10">
                  Preview lesson available
                </span>
                <span className="rounded-full bg-black/30 backdrop-blur-md px-4 py-2 text-sm font-medium text-white border border-white/10">
                  {course.duration}
                </span>
                <span className="rounded-full bg-black/30 backdrop-blur-md px-4 py-2 text-sm font-medium text-white border border-white/10">
                  {course.level}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full bg-red-50 text-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] border border-red-100">
                  Learn from experts
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-extrabold text-slate-950 tracking-tight leading-[1.05]">
                  {course.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
                  {course.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-3 rounded-2xl bg-amber-50 px-4 py-3 border border-amber-100">
                  <div className="flex text-amber-500">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i <= Math.floor(course.rating)
                            ? 'fill-amber-500 text-amber-500'
                            : 'text-amber-200'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-amber-800">{course.rating}</span>
                  <span className="text-sm text-amber-700/80">({course.reviews} reviews)</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 border border-slate-200 text-slate-700 shadow-sm">
                  <Users size={16} className="text-slate-400" />
                  <span className="text-sm font-semibold">{course.students} students enrolled</span>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)]">
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <img
                  src={course.instructorImage}
                  alt={course.instructor}
                  className="w-20 h-20 rounded-2xl object-cover ring-4 ring-slate-50"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-red-600 mb-2">
                    Course Instructor
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{course.instructor}</h3>
                  <p className="text-slate-600 leading-relaxed">{course.instructorBio}</p>
                </div>
              </div>
            </div>

            <div className="sticky top-[88px] z-30 py-1 bg-slate-50/70 backdrop-blur-md">
              <div className="inline-flex rounded-2xl bg-white p-1 border border-slate-200 shadow-sm overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`relative px-5 py-3 rounded-xl text-sm font-semibold capitalize transition-all whitespace-nowrap ${
                      selectedTab === tab
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {selectedTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm">
                        <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                          <span className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center text-red-600 border border-red-100">
                            <BookOpen size={18} />
                          </span>
                          About this course
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-[1.03rem]">
                          {course.overview}
                        </p>
                      </div>

                      <div className="bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm">
                        <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                          <span className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                            <CheckCircle size={18} />
                          </span>
                          What you will learn
                        </h3>

                        <div className="grid sm:grid-cols-2 gap-4">
                          {course.whatYouWillLearn?.map((item, index) => (
                            <div
                              key={index}
                              className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100"
                            >
                              <span className="text-emerald-500 mt-0.5 shrink-0">
                                <CheckCircle size={18} />
                              </span>
                              <span className="text-slate-700 font-medium leading-relaxed">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm">
                        <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                          <span className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
                            <Zap size={18} />
                          </span>
                          Requirements
                        </h3>

                        <ul className="space-y-3">
                          {course.requirements?.map((item, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-3 text-slate-700 font-medium p-4 rounded-2xl bg-slate-50 border border-slate-100"
                            >
                              <div className="w-2 h-2 rounded-full bg-slate-300 mt-2.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {selectedTab === 'curriculum' && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
                        <h2 className="text-2xl font-black text-slate-900">Course Curriculum</h2>
                        <span className="inline-flex items-center w-fit text-sm font-bold text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                          {videos.length || 0} Videos
                        </span>
                      </div>

                      {videosLoading ? (
                        <div className="flex items-center justify-center py-12">
                          <Loader2 className="h-8 w-8 animate-spin text-red-600" />
                        </div>
                      ) : videos.length === 0 ? (
                        <div className="rounded-[24px] border border-slate-200 bg-white p-12 text-center shadow-sm">
                          <PlayCircle size={48} className="mx-auto mb-4 text-slate-300" />
                          <p className="text-slate-500 font-medium">No videos available yet for this course</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {/* Group videos by module */}
                          {Array.from(new Set(videos.map(v => v.moduleName))).map((moduleName, moduleIndex) => {
                            const moduleVideos = videos.filter(v => v.moduleName === moduleName);
                            return (
                              <div key={moduleName} className="space-y-3">
                                <div className="flex items-center gap-3 mb-4">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 font-black border border-red-100">
                                    {moduleIndex + 1}
                                  </div>
                                  <h3 className="text-lg font-bold text-slate-900">{moduleName}</h3>
                                  <span className="text-sm font-semibold text-slate-500">
                                    ({moduleVideos.length} {moduleVideos.length === 1 ? 'video' : 'videos'})
                                  </span>
                                </div>

                                {moduleVideos.map((video, videoIndex) => (
                                  <button
                                    key={video._id}
                                    onClick={() => setSelectedVideo(video)}
                                    className="w-full p-5 flex items-center gap-4 rounded-[20px] border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-red-300 transition-all group text-left"
                                  >
                                    <div className="relative h-24 w-40 rounded-lg overflow-hidden shrink-0 bg-slate-900 border border-slate-700">
                                      <img
                                        src={video.thumbnail}
                                        alt={video.videoTitle}
                                        className="w-full h-full object-cover"
                                      />
                                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                                        <PlayCircle size={32} className="text-white" fill="white" />
                                      </div>
                                      <span className="absolute bottom-2 right-2 text-xs font-bold bg-black/60 text-white px-2 py-1 rounded">
                                        Play
                                      </span>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                                          Lesson {videoIndex + 1}
                                        </span>
                                      </div>
                                      <h4 className="text-base font-bold text-slate-900 mb-1 line-clamp-1 group-hover:text-red-600 transition-colors">
                                        {video.videoTitle}
                                      </h4>
                                      <p className="text-sm text-slate-600 line-clamp-2">{video.description}</p>
                                    </div>

                                    <ChevronRight
                                      size={20}
                                      className="text-slate-400 group-hover:text-red-600 transition-colors shrink-0"
                                    />
                                  </button>
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {selectedTab === 'reviews' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h2 className="text-2xl font-black text-slate-900">Student Reviews</h2>

                        <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 border border-slate-200 shadow-sm">
                          <span className="text-3xl font-black text-slate-900">{course.rating}</span>
                          <div className="flex flex-col">
                            <div className="flex text-amber-500">
                              {[1, 2, 3, 4, 5].map((i) => (
                                <Star
                                  key={i}
                                  size={14}
                                  className={
                                    i <= Math.floor(course.rating)
                                      ? 'fill-amber-500 text-amber-500'
                                      : 'text-slate-300'
                                  }
                                />
                              ))}
                            </div>
                            <span className="text-xs font-bold text-slate-500">Course Rating</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-5">
                        {reviews_data.map((review, index) => (
                          <div
                            key={index}
                            className="bg-white border border-slate-200 rounded-[24px] p-6 sm:p-8 shadow-sm"
                          >
                            <div className="flex items-start gap-4 mb-4">
                              <img
                                src={review.image}
                                alt={review.name}
                                className="w-14 h-14 rounded-full object-cover shadow-sm"
                              />

                              <div className="grow">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-lg">
                                      {review.name}
                                    </h4>
                                    <div className="flex items-center gap-3 mt-1">
                                      <div className="flex text-amber-400">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                          <Star
                                            key={i}
                                            size={14}
                                            className={
                                              i <= review.rating
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'text-slate-200'
                                            }
                                          />
                                        ))}
                                      </div>
                                      <span className="text-xs font-bold text-slate-400">
                                        {new Date(review.date).toLocaleDateString(undefined, {
                                          month: 'long',
                                          year: 'numeric',
                                        })}
                                      </span>
                                    </div>
                                  </div>

                                  <span className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 border border-emerald-100">
                                    Verified learner
                                  </span>
                                </div>
                              </div>
                            </div>

                            <p className="text-slate-600 leading-relaxed">{review.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:w-[34%]">
            <div className="sticky top-32">
              <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_30px_70px_-20px_rgba(15,23,42,0.18)]">
                <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-r from-red-50 via-white to-slate-50" />

                <div className="relative z-10">
                  <div className="mb-8">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
                      Course Price
                    </p>

                    <div className="flex items-end gap-3 mb-3">
                      <span className="text-4xl font-extrabold tracking-tight text-slate-950">
                       ₹{course.price}
                      </span>
                      <span className="text-lg font-semibold text-slate-400 line-through">
                       ₹{course.originalPrice}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-100">
                      <CheckCircle size={14} />
                      Save {Math.round((1 - course.price / course.originalPrice) * 100)}%
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={handleEnroll}
                      disabled={isEnrolling}
                      className="w-full rounded-2xl bg-red-600 text-white py-4 font-bold shadow-lg shadow-red-600/20 hover:bg-red-700 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isEnrolling ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        'Enroll Now'
                      )}
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setIsLiked(!isLiked)}
                        className={`rounded-2xl border py-3 font-semibold transition-all ${
                          isLiked
                            ? 'border-red-200 bg-red-50 text-red-600'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Heart size={17} className={isLiked ? 'fill-red-600' : ''} />
                          {isLiked ? 'Saved' : 'Save'}
                        </div>
                      </button>

                      <button className="rounded-2xl border border-slate-200 bg-slate-50 py-3 font-semibold text-slate-700 hover:bg-white transition-all">
                        <div className="flex items-center justify-center gap-2">
                          <Share2 size={17} />
                          Share
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-100 p-5 space-y-4">
                    <h4 className="text-sm font-bold text-slate-900">This course includes</h4>

                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                        <Clock size={16} />
                      </div>
                      <span>{course.duration} on-demand video</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <BarChart3 size={16} />
                      </div>
                      <span>{course.level} level</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                        <Award size={16} />
                      </div>
                      <span>Certificate of completion</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <MessageSquare size={16} />
                      </div>
                      <span>Access to community</span>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-center">
                      <p className="text-lg font-black text-slate-900">{course.rating}</p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Rated
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-center">
                      <p className="text-lg font-black text-slate-900">{course.students}</p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Students
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-center">
                      <p className="text-lg font-black text-slate-900">
                        {course.modules?.length || 0}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Modules
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    30-Day Money-Back Guarantee
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      
      {selectedVideo && (
        <VideoPlayer 
          video={selectedVideo} 
          onClose={() => setSelectedVideo(null)} 
        />
      )}
    </div>
  );
};

export default CourseDetail;