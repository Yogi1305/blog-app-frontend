import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BaseUrl } from '../main'
import { Link } from 'react-router-dom'

const MyBlog = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getBlogs = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await axios.get(`${BaseUrl}/posts/myposts`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        withCredentials: true
      })
      setBlogs(res.data)
    } catch (error) {
      console.error('Error fetching blogs:', error)
      setError(error.response?.data?.message || 'Failed to load your blogs')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return

    try {
      await axios.delete(`${BaseUrl}/posts/post/${id}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        withCredentials: true
      })
      // Remove deleted blog from state
      setBlogs(blogs.filter(blog => blog._id !== id))
    } catch (error) {
      console.error('Error deleting blog:', error)
      alert('Failed to delete blog. Please try again.')
    }
  }

  useEffect(() => {
    getBlogs()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">My Blogs</h1>
              <p className="text-gray-600 mt-1">Manage your blog posts</p>
            </div>
            <Link 
              to="/createblog"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              + New Blog
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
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
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <svg 
                  className="mx-auto h-12 w-12 text-gray-400" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                  />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">No blogs yet</h3>
                <p className="mt-2 text-gray-500">Get started by creating your first blog post</p>
                <Link 
                  to="/createblog"
                  className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Create Your First Blog
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {blogs.map((blog) => (
                  <article 
                    key={blog.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                  >
                    <div className="md:flex">
                      {/* Image */}
                      

                      {/* Content */}
                      <div className="p-6 flex-1">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                              {blog.title}
                            </h2>
                            <p className="text-gray-600 mb-4 line-clamp-3">
                              {blog.content}
                            </p>
                            <div className="flex items-center text-sm text-gray-500 space-x-4">
                              {blog.createdAt && (
                                <span>
                                  Created: {new Date(blog.createdAt).toLocaleDateString()}
                                </span>
                              )}
                              {blog.updatedAt && blog.updatedAt !== blog.createdAt && (
                                <span>
                                  Updated: {new Date(blog.updatedAt).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-4 flex items-center gap-3">
                          <Link 
                            to={`/myblog/${blog.id}`}
                            className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium transition"
                          >
                            View
                          </Link>
                          <Link 
                            to={`/editblog/${blog._id}`}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                          >
                            Edit
                          </Link>
                          <button 
                            onClick={() => handleDelete(blog._id)}
                            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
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

export default MyBlog