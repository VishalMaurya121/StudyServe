import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import toast from "react-hot-toast";
import {
  BookOpen,
  Video,
  Upload,
  Plus,
  PlayCircle,
  Layers3,
} from "lucide-react";

const Uploads = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("course");
  const [loading, setLoading] = useState(false);

  // ================= COURSE FORM =================
  const [courseData, setCourseData] = useState({
    title: "",
    subtitle: "",
    description: "",
    instructor: "",
    category: "",
    level: "Beginner",
    duration: "",
    price: "",
    image: "",
  });

  // ================= VIDEO FORM =================
  const [videoData, setVideoData] = useState({
    courseId: "",
    moduleName: "",
    videoTitle: "",
    videoUrl: "",
    thumbnail: "",
    description: "",
  });

  // ================= HANDLE INPUT =================
  const handleCourseChange = (e) => {
    setCourseData({
      ...courseData,
      [e.target.name]: e.target.value,
    });
  };

  const handleVideoChange = (e) => {
    setVideoData({
      ...videoData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT COURSE =================
  const handleCourseSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login to upload courses");
      return;
    }

    try {
      setLoading(true);

      await api.post("/courses", courseData);

      toast.success("Course uploaded successfully");

      // Reset form
      setCourseData({
        title: "",
        subtitle: "",
        description: "",
        instructor: "",
        category: "",
        level: "Beginner",
        duration: "",
        price: "",
        image: "",
      });

      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(
        error.response?.data?.message || "Failed to upload course"
      );
    }
  };

  // ================= SUBMIT VIDEO =================
  const handleVideoSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login to upload videos");
      return;
    }

    try {
      setLoading(true);

      await api.post("/videos", videoData);

      toast.success("Video uploaded successfully");

      // Reset form
      setVideoData({
        courseId: "",
        moduleName: "",
        videoTitle: "",
        videoUrl: "",
        thumbnail: "",
        description: "",
      });

      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || "Failed to upload video");
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-100 w-100 rounded-full bg-red-600/20 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] h-125 w-125 rounded-full bg-orange-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* ================= HERO ================= */}
        <div className="mb-10 rounded-4xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-300">
                <Upload size={16} />
                Creator Dashboard
              </div>

              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                Upload and Manage
                <span className="block bg-linear-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  Your Courses
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                Create premium learning experiences by uploading courses,
                modules, and videos in one streamlined dashboard.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                <BookOpen className="mx-auto mb-4 h-10 w-10 text-red-400" />
                <h3 className="text-3xl font-black">500+</h3>
                <p className="mt-2 text-sm text-slate-400">Courses Uploaded</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                <Video className="mx-auto mb-4 h-10 w-10 text-orange-400" />
                <h3 className="text-3xl font-black">10K+</h3>
                <p className="mt-2 text-sm text-slate-400">Videos Published</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= TABS ================= */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => setActiveTab("course")}
            className={`group flex items-center justify-center gap-3 rounded-2xl px-8 py-5 text-lg font-black transition-all duration-300 ${
              activeTab === "course"
                ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            <BookOpen
              className={`h-5 w-5 ${
                activeTab === "course" ? "text-white" : "text-red-400"
              }`}
            />
            Upload Course
          </button>

          <button
            onClick={() => setActiveTab("video")}
            className={`group flex items-center justify-center gap-3 rounded-2xl px-8 py-5 text-lg font-black transition-all duration-300 ${
              activeTab === "video"
                ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            <PlayCircle
              className={`h-5 w-5 ${
                activeTab === "video" ? "text-white" : "text-orange-400"
              }`}
            />
            Upload Video
          </button>
        </div>

        {/* ================= COURSE FORM ================= */}
        {activeTab === "course" && (
          <div className="rounded-4xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="mb-10 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600">
                <Layers3 className="h-8 w-8 text-white" />
              </div>

              <div>
                <h2 className="text-3xl font-black">Create New Course</h2>

                <p className="mt-1 text-slate-400">
                  Fill course details and publish your content
                </p>
              </div>
            </div>

            <form onSubmit={handleCourseSubmit} className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Course Title
                  </label>

                  {/* Fill course title */}
                  <input
                    type="text"
                    name="title"
                    value={courseData.title}
                    onChange={handleCourseChange}
                    placeholder="Master MERN Stack"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Subtitle
                  </label>

                  {/* Fill subtitle */}
                  <input
                    type="text"
                    name="subtitle"
                    value={courseData.subtitle}
                    onChange={handleCourseChange}
                    placeholder="Become a full stack developer"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Instructor Name
                  </label>

                  {/* Fill instructor name */}
                  <input
                    type="text"
                    name="instructor"
                    value={courseData.instructor}
                    onChange={handleCourseChange}
                    placeholder="John Doe"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Category
                  </label>

                  {/* Fill category */}
                  <input
                    type="text"
                    name="category"
                    value={courseData.category}
                    onChange={handleCourseChange}
                    placeholder="Web Development"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Level
                  </label>

                  <select
                    name="level"
                    value={courseData.level}
                    onChange={handleCourseChange}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Duration
                  </label>

                  {/* Fill duration */}
                  <input
                    type="text"
                    name="duration"
                    value={courseData.duration}
                    onChange={handleCourseChange}
                    placeholder="12 Weeks"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Price
                  </label>

                  {/* Fill price */}
                  <input
                    type="number"
                    name="price"
                    value={courseData.price}
                    onChange={handleCourseChange}
                    placeholder="4999"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Course Image URL
                  </label>

                  {/* Add image url */}
                  <input
                    type="text"
                    name="image"
                    value={courseData.image}
                    onChange={handleCourseChange}
                    placeholder="https://..."
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                  Description
                </label>

                {/* Fill course description */}
                <textarea
                  rows={6}
                  name="description"
                  value={courseData.description}
                  onChange={handleCourseChange}
                  placeholder="Write complete course description..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-red-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-red-600 py-5 text-lg font-black transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? (
                  "Uploading..."
                ) : (
                  <>
                    <Plus className="h-5 w-5" />
                    Publish Course
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* ================= VIDEO FORM ================= */}
        {activeTab === "video" && (
          <div className="rounded-4xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="mb-10 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500">
                <Video className="h-8 w-8 text-white" />
              </div>

              <div>
                <h2 className="text-3xl font-black">Upload Course Video</h2>

                <p className="mt-1 text-slate-400">
                  Add new lessons to existing courses
                </p>
              </div>
            </div>

            <form onSubmit={handleVideoSubmit} className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Existing Course ID
                  </label>

                  {/* Fill course id */}
                  <input
                    type="text"
                    name="courseId"
                    value={videoData.courseId}
                    onChange={handleVideoChange}
                    placeholder="Enter course id"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Module Name
                  </label>

                  {/* Fill module name */}
                  <input
                    type="text"
                    name="moduleName"
                    value={videoData.moduleName}
                    onChange={handleVideoChange}
                    placeholder="Module 1"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Video Title
                  </label>

                  {/* Fill video title */}
                  <input
                    type="text"
                    name="videoTitle"
                    value={videoData.videoTitle}
                    onChange={handleVideoChange}
                    placeholder="Introduction to React"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Video URL
                  </label>

                  {/* Add cloudinary video url */}
                  <input
                    type="text"
                    name="videoUrl"
                    value={videoData.videoUrl}
                    onChange={handleVideoChange}
                    placeholder="https://..."
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-orange-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                    Thumbnail URL
                  </label>

                  {/* Add thumbnail url */}
                  <input
                    type="text"
                    name="thumbnail"
                    value={videoData.thumbnail}
                    onChange={handleVideoChange}
                    placeholder="https://..."
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-bold uppercase tracking-widest text-slate-400">
                  Video Description
                </label>

                {/* Fill video description */}
                <textarea
                  rows={6}
                  name="description"
                  value={videoData.description}
                  onChange={handleVideoChange}
                  placeholder="Write video lesson description..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none transition focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 py-5 text-lg font-black transition hover:bg-orange-600 disabled:opacity-60"
              >
                {loading ? (
                  "Uploading..."
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    Upload Video
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Uploads;
