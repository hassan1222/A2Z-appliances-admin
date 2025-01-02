import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import parse from 'html-react-parser';  // Import html-react-parser

const ViewBlog = () => {
  const { id } = useParams(); // Get the blog ID from the URL
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const backendURL = process.env.REACT_APP_BackendURL;

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`${backendURL}/api/blogs/blogs/${id}`);
        if (!response.ok) throw new Error('Failed to fetch blog');
        const data = await response.json();
        setBlog(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, backendURL]);

  if (loading) return <div>Loading...</div>;

  if (error) return <div className="text-red-600">{error}</div>;

  if (!blog) return <div>No blog found</div>;

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="mx-auto max-w-screen-xl">
        {/* Blog Detail Section */}
        <div className="p-4 bg-white rounded-lg shadow sm:p-6 xl:p-8 mb-4">
          <div className="mb-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-blue-500 hover:underline"
            >
              Back to Dashboard
            </button>
          </div>

          {/* Header Image */}
          <div className="mb-4">
            <img
              src={blog.headerImage}
              alt={blog.title}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{blog.title}</h1>

          {/* Full Content */}
          <div className="prose max-w-none text-gray-700">
            {parse(blog.fullContent)}  {/* Use html-react-parser to render the full content */}
          </div>

          {/* Meta Information */}
          <div className="mt-6 text-sm text-gray-500">
            <p><strong>Categories:</strong> {blog.categories.join(', ')}</p>
            <p><strong>Created on:</strong> {new Date(blog.createdAt).toLocaleDateString()}</p>
            <p><strong>Last Updated:</strong> {new Date(blog.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewBlog;
