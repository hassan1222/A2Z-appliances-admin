import React from 'react';
import { DataTable } from "simple-datatables";
import { useEffect, useRef, useState } from 'react';
import "simple-datatables/dist/style.css";
import { useNavigate } from 'react-router-dom';
import { FaEdit } from "react-icons/fa";
import { getAllBlogs } from '../../service/blogService'
export default function Blogs() {
    const tableRef = useRef(null);
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const backendURL = process.env.REACT_APP_BackendURL;
    const [limit, setLimit] = useState(5);
    const backendURL = process.env.REACT_APP_BackendURL;

    const fetchBlogs = async () => {
        try {
            const response = await getAllBlogs(page, limit, searchQuery);

            // const result = await response.json();
            const blogs = response.blogs || [];

            setBlogs(blogs);

            const tableData = {
              headings: ["Title", "Date Published", "Actions"],
              data: blogs.map((blog) => [
                  blog.title,
                  new Date(blog.createdAt).toLocaleDateString(),
                  `<div className="flex  justify-center">
                  <a class="edit-btn text-black-700 cursor-pointer" data-id="${blog._id}">
                        <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.232 3.232a2.5 2.5 0 013.536 0l1.768 1.768a2.5 2.5 0 010 3.536l-10.5 10.5a2 2 0 01-1.062.561l-4.5.75a.5.5 0 01-.588-.588l.75-4.5a2 2 0 01.561-1.062l10.5-10.5zm2.121 1.414a.5.5 0 00-.707 0l-10.5 10.5a.5.5 0 00-.14.265l-.561 3.371 3.371-.561a.5.5 0 00.265-.14l10.5-10.5a.5.5 0 000-.707l-1.768-1.768zm-9.646 13.95a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"></path>
                        </svg>
                    </a>
                  <a class="delete-btn text-red-700 cursor-pointer" data-id="${blog._id}">
                      <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
                      </svg>
                  </a></div>`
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
                    // perPageSelect: false,
                    sortable: true,
                    paging: true, // enable or disable pagination
                    perPage: 2, // set the number of rows per page                   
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
                    setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== blogId));
                    alert('Blog deleted successfully!');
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
        const fetchBlogs = async () => {
            try {
                const response = await fetch(
                    `${backendURL}/api/blogs/blogs`
                );

                const result = await response.json();
                const blogs = result.blogs || [];

                setBlogs(blogs); // Store blogs for editing/deleting

                const tableData = {
                    headings: ["Title", "Date Published", "Actions"],
                    data: blogs.map((blog) => [
                        blog.title,
                        new Date(blog.createdAt).toLocaleDateString(),
                        `<button class="edit-btn" data-id="${blog._id}">
                            <svg class="w-4 h-4 inline-block" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 13v3h3l9-9-3-3L4 13zm12-9l-3-3-2 2 3 3 2-2z"/>
                            </svg> Edit
                        </button>
                        <button class="delete-btn" data-id="${blog._id}">
                            <svg class="w-4 h-4 inline-block" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
                            </svg> Delete
                        </button>`
                    ]),
                };

                if (tableRef.current) {
                    const dataTable = new DataTable(tableRef.current, {
                        data: tableData,
                        searchable: true,
                        perPageSelect: false,
                        sortable: true,
                        perPage:3,
                    });

                    // Attach event listeners to action buttons
                    tableRef.current.addEventListener('click', (e) => {
                        if (e.target.closest('.edit-btn')) {
                            const blogId = e.target.closest('.edit-btn').dataset.id;
                            navigate(`/update/${blogId}`);
                        } else if (e.target.closest('.delete-btn')) {
                            const blogId = e.target.closest('.delete-btn').dataset.id;
                            handleDelete(blogId);
                        }
                    });

                    return () => dataTable.destroy();
                }
            } catch (error) {
                console.error('Error fetching blogs:', error);
            }
        };

        fetchBlogs();
    }, [backendURL, page, searchQuery, navigate]);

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
                <table id="blog-table" ref={tableRef}>
                </table>
            </div>
        </div>
    );
}
