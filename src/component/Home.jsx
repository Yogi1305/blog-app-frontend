import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { BaseUrl } from '../main.jsx'

const Home = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getBlogs = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await axios.get(`${BaseUrl}/posts/post`, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      })
      setBlogs(res.data)
      console.log(res.data)
    } catch (error) {
      console.error('Error fetching blogs:', error)
      setError('Failed to load blogs. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getBlogs()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Blog App</h1>
            <div className="flex gap-4">
              <Link 
                to="/createblog" 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Create Blog
              </Link>
              <Link 
                to="/myblog" 
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                My Blogs
              </Link>
                <Link to="/login" classname="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
                Login
                </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Recent Posts</h2>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600">{error}</p>
            <button 
              onClick={getBlogs}
              className="mt-2 text-red-700 underline hover:text-red-800"
            >
              Try again
            </button>
          </div>
        )}

        {/* Blog List */}
        {!loading && !error && (
          <>
            {blogs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg mb-4">No blogs yet</p>
                <Link 
                  to="/createblog"
                  className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Create Your First Blog
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                  <article 
                    key={blog._id || blog.id} 
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                  >
                    {blog.image && (
                      <img 
                        src={blog.image} 
                        alt={blog.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-5">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {blog.content || blog.description}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{blog.author?.name || 'Anonymous'}</span>
                        {blog.createdAt && (
                          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                        )}
                      </div>
                      <Link 
                        to={`/blog/${blog._id || blog.id}`}
                        className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Read more →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default Home