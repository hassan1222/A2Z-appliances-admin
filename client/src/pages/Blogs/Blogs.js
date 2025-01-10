import React, { useEffect, useRef, useState } from 'react';
import { DataTable } from "simple-datatables";
import { useNavigate } from 'react-router-dom';
import { getAllBlogs, deleteBlog } from '../../service/blogService';
import CategoryModal from "../Modal/CategoryModal";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Blogs() {
    const tableRef = useRef(null);
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState([]);
    const [deleteCategoryModal, setDeleteCategoryModal] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const backendURL = process.env.REACT_APP_BackendURL;

    // Fetching blogs data
    const fetchBlogs = async () => {
        try {
            const response = await getAllBlogs();
            const blogs = response.blogs || [];
            setBlogs(blogs);
            if (tableRef.current && tableRef.current.dataTable) {
                // Update table data
                tableRef.current.dataTable.rows().clear();
                tableRef.current.dataTable.rows.add(blogs.map((blog) => [
                    blog.title,
                    new Date(blog.createdAt).toLocaleDateString(),
                    `<div className="flex justify-center">
                        <a class="edit-btn text-black-700 cursor-pointer" data-id="${blog._id}">
                            <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15.232 3.232a2.5 2.5 0 013.536 0l1.768 1.768a2.5 2.5 0 010 3.536l-10.5 10.5a2 2 0 01-1.062.561l-4.5.75a.5.5 0 01-.588-.588l.75-4.5a2 2 0 01.561-1.062l10.5-10.5zm2.121 1.414a.5.5 0 00-.707 0l-10.5 10.5a.5.5 0 00-.14.265l-.561 3.371 3.371-.561a.5.5 0 00.265-.14l10.5-10.5a.5.5 0 000-.707l-1.768-1.768zm-9.646 13.95a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"></path>
                            </svg>
                        </a>
                        <a class="delete-btn text-red-700 cursor-pointer" data-id="${blog._id}">
                            <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
                            </svg>
                        </a>
                    </div>` 
                ]));
                tableRef.current.dataTable.draw();  // Redraw the table
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        }
    };

    // Handle delete action by opening the modal
    const handleDelete = (blogId) => {
        setCategoryToDelete(blogId);
        setDeleteCategoryModal(true); // Show the modal
    };

    // Handle deletion confirmation
    const handleConfirmDeleteCategory = async () => {
        if (categoryToDelete) {
            try {
                const response = await deleteBlog(categoryToDelete);

                if (response.success) {
                    toast.success('Blog deleted successfully!');
                    
                    // Update the blogs list to remove the deleted blog
                    setBlogs(prevBlogs => prevBlogs.filter(blog => blog._id !== categoryToDelete));
                } else {
                    alert(response.message || 'Failed to delete the blog.');
                }
            } catch (error) {
                console.error('Error deleting blog:', error.message);
                toast.error('An error occurred while deleting the blog. Please try again.');
            }
        }
        setDeleteCategoryModal(false); // Close the modal after deletion
    };

    useEffect(() => {
        fetchBlogs(); // Fetch blogs on component mount
    }, []);

    useEffect(() => {
        if (blogs.length > 0 && !tableRef.current?.dataTable) {
            // Initialize DataTable when blogs data is ready
            const tableData = {
                headings: ["Title", "Date Published", "Actions"],
                data: blogs.map((blog) => [
                    blog.title,
                    new Date(blog.createdAt).toLocaleDateString(),
                    `<div className="flex justify-center">
                        <a class="edit-btn text-black-700 cursor-pointer" data-id="${blog._id}">
                            <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15.232 3.232a2.5 2.5 0 013.536 0l1.768 1.768a2.5 2.5 0 010 3.536l-10.5 10.5a2 2 0 01-1.062.561l-4.5.75a.5.5 0 01-.588-.588l.75-4.5a2 2 0 01.561-1.062l10.5-10.5zm2.121 1.414a.5.5 0 00-.707 0l-10.5 10.5a.5.5 0 00-.14.265l-.561 3.371 3.371-.561a.5.5 0 00.265-.14l10.5-10.5a.5.5 0 000-.707l-1.768-1.768zm-9.646 13.95a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"></path>
                            </svg>
                        </a>
                        <a class="delete-btn text-red-700 cursor-pointer" data-id="${blog._id}">
                            <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
                            </svg>
                        </a>
                    </div>` 
                ]), 
            };

            tableRef.current.dataTable = new DataTable(tableRef.current, {
                data: tableData,
                searchable: false,
                perPageSelect: false,
                sortable: true,
                paging: true,
                perPage: 6,
            });

            // Attach event listeners for edit and delete buttons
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
    }, [blogs]);

    return (
        <div>
            <ToastContainer />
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

            {/* CategoryModal for deletion */}
            <CategoryModal
                show={deleteCategoryModal}
                onClose={() => setDeleteCategoryModal(false)}
                title="Delete Blog"
                isDeleteModal={true}
                onDelete={handleConfirmDeleteCategory}
            />
        </div>
    );
}
