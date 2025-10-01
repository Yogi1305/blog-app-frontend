import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { BaseUrl } from '../main'

const Createblog = () => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()
    


    const handleCreateBlog = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess(false)

        
        try {
            const response = await axios.post(`${BaseUrl}/posts/create`, 
                { title, content },
                {
                    headers: {
                        'Content-Type': 'application/json',
                         'Authorization': `Bearer ${localStorage.getItem('access_token')}`

                    },
                    withCredentials: true
                }
            )
            console.log(response.data)
            setSuccess(true)
            
           
            setTitle('')
            setContent('')
            
            
            setTimeout(() => {
                navigate('/')
            }, 1500)
           
        } catch (error) {
            console.log(error)
            setError(error.response?.data?.message || 'Failed to create blog. Please try again.')
        } finally {
            setLoading(false)
        }
    }
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">Create New Blog Post</h1>
                        <p className="text-gray-600">Share your thoughts with the world</p>
                    </div>

                    <form onSubmit={handleCreateBlog} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                Blog Title
                            </label>
                            <input
                                id="title"
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-lg"
                                placeholder="Enter an engaging title..."
                            />
                        </div>

                        <div>
                            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                                Content
                            </label>
                            <textarea
                                id="content"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                required
                                rows={12}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition resize-y"
                                placeholder="Write your blog content here..."
                            />
                            <p className="text-sm text-gray-500 mt-2">
                                {content.length} characters
                            </p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg text-sm">
                                Blog post created successfully! Redirecting...
                            </div>
                        )}

                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Publishing...' : 'Publish Blog Post'}
                            </button>
                            
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-6 bg-white rounded-lg shadow p-6">
                    <h3 className="font-semibold text-gray-800 mb-2">Writing Tips</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Keep your title clear and engaging</li>
                        <li>• Break your content into readable paragraphs</li>
                        <li>• Use proper grammar and spelling</li>
                        <li>• Add value to your readers</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Createblog