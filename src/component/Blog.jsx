import React from 'react'
import { useParams } from 'react-router-dom';

const Blog = () => {
    const { id } = useParams();
  return (
    <div>
        <h1>Single Blog Page</h1>
        <p>Blog ID: {id}</p>
    </div>
  )
}

export default Blog
