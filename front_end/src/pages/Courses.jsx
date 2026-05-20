import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Star,
  Filter,
  X,
  Loader2,
  ArrowRight,
} from 'lucide-react'

import Footer from '../components/Footer'
import { courseAPI } from '../utils/api'
import { toast } from 'react-hot-toast'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  const [loading, setLoading] = useState(true)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedLevel, setSelectedLevel] = useState('All Levels')
  const [sortBy, setSortBy] = useState('popular')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)

        const response = await courseAPI.getAll()

        if (response.data.success) {
          setCourses(response.data.data)
          setFilteredCourses(response.data.data)
        }
      } catch (error) {
        toast.error('Failed to fetch courses')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  useEffect(() => {
    let result = [...courses]

    // CATEGORY
    if (selectedCategory !== 'All') {
      result = result.filter(
        (course) => course.category === selectedCategory
      )
    }

    // LEVEL
    if (selectedLevel !== 'All Levels') {
      result = result.filter(
        (course) => course.level === selectedLevel
      )
    }

    // SEARCH
    if (searchQuery) {
      result = result.filter(
        (course) =>
          course.title
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          course.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          course.instructor
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
      )
    }

    // SORT
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break

      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break

      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break

      case 'popular':
      default:
        result.sort((a, b) => b.students - a.students)
    }

    setFilteredCourses(result)
  }, [
    courses,
    selectedCategory,
    selectedLevel,
    searchQuery,
    sortBy,
  ])

  const categories = [
    'All',
    'Web Development',
    'Data Science',
    'Programming',
    'Design',
  ]

  const levels = [
    'All Levels',
    'Beginner',
    'Intermediate',
    'Advanced',
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="border-b border-slate-100 bg-white py-10 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-red-600">
              Premium Learning Platform
            </span>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Expand Your
              <span className="text-red-600">
                {' '}
                Knowledge.
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        {/* FILTERS */}
        <div className="mb-14 rounded-4xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            {/* SEARCH */}
            <div className="relative w-full xl:max-w-md">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <Filter className="h-5 w-5" />
              </div>

              <input
                type="text"
                placeholder="Search courses, instructors..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                className="w-full rounded-2xl border-none bg-slate-50 py-4 pl-12 pr-4 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 outline-none transition-all focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* FILTER OPTIONS */}
            <div className="flex w-full flex-col gap-4 xl:w-auto xl:flex-row xl:items-center">
              {/* CATEGORY */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() =>
                      setSelectedCategory(cat)
                    }
                    className={`whitespace-nowrap rounded-full px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] transition-all duration-300 ${
                      selectedCategory === cat
                        ? 'bg-slate-950 text-white shadow-lg shadow-slate-200'
                        : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* LEVEL */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {levels.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() =>
                      setSelectedLevel(lvl)
                    }
                    className={`whitespace-nowrap rounded-full px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] transition-all duration-300 ${
                      selectedLevel === lvl
                        ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                        : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              {/* SORT */}
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
                className="w-full rounded-2xl border-none bg-white py-3 pl-4 pr-10 text-[11px] font-black uppercase tracking-[0.18em] text-slate-700 shadow-sm ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-red-600 sm:w-auto"
              >
                <option value="popular">
                  Most Popular
                </option>

                <option value="rating">
                  Highest Rated
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-10">
            {/* COURSES */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32">
                <Loader2 className="mb-5 h-12 w-12 animate-spin text-red-600" />

                <p className="text-sm font-black uppercase tracking-[0.25em] text-slate-500">
                  Loading Courses
                </p>
              </div>
            ) : filteredCourses.length > 0 ? (
              <>
                {/* TOP INFO */}
                <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                      Explore Premium Courses
                    </h2>

                    <p className="mt-2 text-base text-slate-500">
                      Showing{' '}
                      <span className="font-bold text-slate-900">
                        {filteredCourses.length}
                      </span>{' '}
                      expertly curated courses for your
                      growth.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
                    <div className="h-3 w-3 rounded-full bg-emerald-500" />

                    <span className="text-sm font-bold text-slate-700">
                      Updated Weekly
                    </span>
                  </div>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
                  {filteredCourses.map((course) => (
                    <Link
                      key={course._id}
                      to={`/course/${course._id}`}
                      className="group relative overflow-hidden rounded-4xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-red-100 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12)]"
                    >
                      {/* IMAGE */}
                      <div className="relative overflow-hidden">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

                        {/* LEVEL */}
                        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-600 shadow-lg">
                          {course.level}
                        </div>

                        {/* RATING */}
                        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 shadow-lg">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-black text-slate-900">
                            {course.rating}
                          </span>
                        </div>

                        {/* CATEGORY */}
                        <div className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white backdrop-blur-md">
                          {course.category}
                        </div>
                      </div>

                      {/* CONTENT */}
                      <div className="flex flex-col p-6">
                        <h3 className="line-clamp-2 text-2xl font-black leading-tight tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-red-600">
                          {course.title}
                        </h3>

                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-500">
                          {course.description}
                        </p>

                        <div className="mt-6 flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-r from-red-500 to-rose-500 text-sm font-black text-white shadow-lg">
                            {course.instructor?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-wider text-slate-400">
                              Instructor
                            </p>
                            <p className="text-sm font-bold text-slate-800">
                              {course.instructor}
                            </p>
                          </div>
                        </div>

                        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                              Price
                            </p>
                            <h4 className="mt-1 text-3xl font-black tracking-tight text-slate-950">
                              ₹{course.price}
                            </h4>
                          </div>
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white">
                            <ArrowRight size={20} />
                          </div>
                        </div>
                      </div>

                      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-red-500/10 blur-3xl" />
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center px-4 py-24 text-center sm:py-32">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-slate-300">
                  <X size={48} />
                </div>

                <h3 className="text-3xl font-black text-slate-950">
                  No Courses Found
                </h3>

                <p className="mt-3 max-w-md text-base leading-7 text-slate-500">
                  Try adjusting your search or filters to
                  discover more courses.
                </p>

                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setSelectedLevel('All Levels');
                  }}
                  className="mt-8 rounded-2xl bg-red-600 px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:scale-105 hover:bg-red-700"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
      </section>

      <Footer />
    </div>
  )
}

export default Courses