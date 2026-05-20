import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const Sidebar = () => {
  const [expandedCategory, setExpandedCategory] = useState(null)

  const categories = [
    {
      name: 'Web Development',
      subcategories: ['Frontend', 'Backend', 'Full Stack', 'Web Design']
    },
    {
      name: 'Data Science',
      subcategories: ['Python', 'Machine Learning', 'Data Analysis', 'Deep Learning']
    },
    {
      name: 'Programming',
      subcategories: ['JavaScript', 'Python', 'Java', 'C++']
    },
    {
      name: 'Design',
      subcategories: ['UI/UX', 'Graphic Design', 'Web Design', 'Animation']
    },
    {
      name: 'Business',
      subcategories: ['Entrepreneurship', 'Marketing', 'Finance', 'Management']
    }
  ]

  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced']
  const durations = ['Less than 1 week', '1-4 weeks', '1-3 months', '3-6 months', '6+ months']

  const toggleCategory = (index) => {
    setExpandedCategory(expandedCategory === index ? null : index)
  }

  return (
    <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 p-6 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
      {/* Categories */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.map((category, index) => (
            <div key={index}>
              <button
                onClick={() => toggleCategory(index)}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {category.name}
                <ChevronDown
                  size={16}
                  className={`transition-transform ${expandedCategory === index ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedCategory === index && (
                <div className="pl-4 space-y-2 mt-2">
                  {category.subcategories.map((sub, subIndex) => (
                    <a
                      key={subIndex}
                      href="#"
                      className="block text-sm text-gray-600 hover:text-red-600 transition-colors"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Level Filter */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Level</h3>
        <div className="space-y-2">
          {levels.map((level, index) => (
            <label key={index} className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="level" className="w-4 h-4 text-red-600" defaultChecked={index === 0} />
              <span className="text-sm text-gray-700">{level}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Duration Filter */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Duration</h3>
        <div className="space-y-2">
          {durations.map((duration, index) => (
            <label key={index} className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-red-600 rounded" />
              <span className="text-sm text-gray-700">{duration}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-700 block mb-2">Max Price: $100</label>
            <input
              type="range"
              min="0"
              max="500"
              defaultValue="100"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
          </div>
          <button className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
            Apply Filters
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
