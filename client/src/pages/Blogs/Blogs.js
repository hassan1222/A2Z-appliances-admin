import React from 'react';
import { DataTable } from "simple-datatables";
import { useEffect, useRef, useState } from 'react';
import "simple-datatables/dist/style.css";
import { useNavigate } from 'react-router-dom';
import { FaEdit } from "react-icons/fa";

export default function Blogs() {
    const tableRef = useRef(null);
    const navigate = useNavigate();

    const [blogs, setBlogs] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const backendURL = process.env.REACT_APP_BackendURL;

    const fetchBlogs = async () => {
        try {
            const response = await fetch(
                `${backendURL}/api/blogs/blogs?page=${page}&limit=5&search=${searchQuery}`
            );

            const result = await response.json();
            const blogs = result.blogs || [];

            setBlogs(blogs);

            const tableData = {
              headings: ["Title", "Date Published", "Actions"],
              data: blogs.map((blog) => [
                  blog.title,
                  new Date(blog.createdAt).toLocaleDateString(),
                  `<button class="edit-btn" data-id="${blog._id}">
                      <i class="fa fa-edit"></i> <!-- Assuming you're using Font Awesome for the edit icon -->
                  </button>
                  <button class="delete-btn" data-id="${blog._id}">
                      <svg class="w-4 h-4 inline-block" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
                      </svg>
                  </button>`
              ]),
          };
            if (tableRef.current) {
                // Destroy existing DataTable to reinitialize
                if (tableRef.current.dataTable) {
                    tableRef.current.dataTable.destroy();
                }

                // Initialize DataTable with new data
                tableRef.current.dataTable = new DataTable(tableRef.current, {
                    data: tableData,
                    searchable: false,
                    perPageSelect: false,
                    sortable: true,
                });

                // Attach event listeners
                tableRef.current.addEventListener('click', (e) => {
                    if (e.target.closest('.edit-btn')) {
                        const blogId = e.target.closest('.edit-btn').dataset.id;
                        navigate(`/update/${blogId}`);
                    } else if (e.target.closest('.delete-btn')) {
                        const blogId = e.target.closest('.delete-btn').dataset.id;
                        handleDelete(blogId);
                    }
                });
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        }
    };

    const handleDelete = async (blogId) => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            try {
                const response = await fetch(`${backendURL}/api/blogs/blogs/${blogId}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    alert('Blog deleted successfully!');
                    fetchBlogs(); // Refetch blogs to refresh the table
                } else {
                    const errorData = await response.json();
                    console.error('Failed to delete blog:', errorData.message);
                    alert('Failed to delete blog.');
                }
            } catch (error) {
                console.error('Error deleting blog:', error);
                alert('An error occurred while deleting the blog.');
            }
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, [page, searchQuery]);

    return (
        <div>
            <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-bold leading-none text-gray-900">Blog</h1>
                    <button
                        onClick={() => navigate('/addblog')}
                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:ring-green-300"
                    >
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        Add Blog
                    </button>
                </div>
                <table id="blog-table" ref={tableRef}></table>
            </div>
        </div>
    );
}
