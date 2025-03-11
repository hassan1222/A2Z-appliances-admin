import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBlogsWithParams, deleteBlog } from "../../service/blogService";
import CategoryModal from "../Modal/CategoryModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const backendURL = process.env.REACT_APP_BackendURL;

const Blogs = () => {
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalBlogs, setTotalBlogs] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [deleteCategoryModal, setDeleteCategoryModal] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    // Add new state variables for date picker
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedBlogId, setSelectedBlogId] = useState(null);
    const [publishDate, setPublishDate] = useState('');

    // Fetch blogs with pagination and search
    const fetchBlogs = async (page = 1) => {
        setIsLoading(true);
        try {
            // If searchTerm exists, ignore pagination
            const response = await getAllBlogsWithParams(
                searchTerm ? undefined : page, 
                searchTerm ? undefined : 4, 
                searchTerm
            );
    
            setBlogs(response.blogs);
            setTotalPages(response.totalPages);
            setTotalBlogs(response.totalBlogs);
        } catch (error) {
            toast.error("Failed to fetch blogs");
            console.error("Error fetching blogs:", error);
        }
        setIsLoading(false);
    };

    // Implement the handlePublishClick function from Dashboard
    const handlePublishClick = (id, currentStatus) => {
        if (!currentStatus) {
            // If currently unpublished, show the date picker
            setSelectedBlogId(id);
            setShowDatePicker(true);
            setPublishDate(''); // Reset date
        } else {
            // If already published, just unpublish directly
            handleTogglePublish(id, currentStatus);
        }
    };

    // Update handleTogglePublish to support scheduled publishing
    const handleTogglePublish = async (id, currentStatus, date = null) => {
        try {
            // If date provided, ensure it's in ISO format
            const requestBody = date ? { publishDate: new Date(date).toISOString() } : {};
            
            const response = await fetch(`${backendURL}/api/blogs/blogs/${id}/publish`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });
        
            if (response.ok) {
                const updatedBlog = await response.json();
                setBlogs((prevBlogs) =>
                    prevBlogs.map((blog) =>
                        blog._id === id ? { ...blog, publish: !currentStatus } : blog
                    )
                );
        
                // Close date picker if open
                setShowDatePicker(false);
                setSelectedBlogId(null);
        
                // Show success message
                toast.success(currentStatus ? "Blog unpublished" : "Blog scheduled for publishing");
                
                // Refetch blogs to refresh the table
                fetchBlogs(currentPage);
            } else {
                console.error('Failed to toggle publish status:', response.statusText);
                toast.error("Failed to update publish status");
            }
        } catch (error) {
            console.error('Error toggling publish status:', error);
            toast.error("Error updating publish status");
        }
    };

    // Add handleDateSubmit function from Dashboard
    const handleDateSubmit = () => {
        if (selectedBlogId) {
            // If date is empty, use current date
            const dateToUse = publishDate || new Date().toISOString().split('T')[0];
            handleTogglePublish(selectedBlogId, false, dateToUse);
        }
    };

    // Format date helper function
    const formatDate = (dateString) => {
        if (!dateString) return 'Not scheduled';
        const date = new Date(dateString);
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
    };
    
    useEffect(() => {
        fetchBlogs(currentPage);
    }, [currentPage, searchTerm]);

    const handleDelete = (blogId) => {
        setCategoryToDelete(blogId);
        setDeleteCategoryModal(true);
    };

    const handleConfirmDelete = async () => {
        if (categoryToDelete) {
            try {
                const response = await deleteBlog(categoryToDelete);
                if (response.success) {
                    toast.success("Blog deleted successfully!");
                    fetchBlogs(currentPage);
                } else {
                    toast.error(response.message || "Failed to delete the blog.");
                }
            } catch (error) {
                toast.error("An error occurred while deleting the blog.");
                console.error("Error deleting blog:", error);
            }
        }
        setDeleteCategoryModal(false);
    };

    const renderPagination = () => (
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
            <div className="flex flex-1 justify-between sm:hidden">
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Previous
                </button>
                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Next
                </button>
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <p className="text-sm text-gray-700">
                    Showing <span className="font-medium">{blogs.length}</span> of{" "}
                    <span className="font-medium">{totalBlogs}</span> results
                </p>
                <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                                currentPage === page
                                    ? "z-10 bg-indigo-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                    : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0"
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                </nav>
            </div>
        </div>
    );

    return (
        <div className="p-4">
            <ToastContainer />
            <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4">
                    <div className="w-full md:w-1/2">
                        <form className="flex items-center">
                            <label htmlFor="simple-search" className="sr-only">Search</label>
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                    placeholder="Search blogs"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </form>
                    </div>
                    <button
                        onClick={() => navigate("/addblog")}
                        className="text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-4 py-2"
                    >
                        Add Blog
                    </button>
                </div>

                {/* Date Picker Modal */}
                {showDatePicker && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-md mx-4">
                            <div className="border-b dark:border-gray-700 px-4 py-3 flex justify-between items-center">
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Select Publish Date</h3>
                                <button 
                                    type="button" 
                                    className="text-gray-400 hover:text-gray-900 dark:hover:text-white"
                                    onClick={() => setShowDatePicker(false)}
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="p-4">
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Publish Date and Time
                                    </label>
                                    <input 
                                        type="datetime-local" 
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                                        value={publishDate}
                                        onChange={(e) => setPublishDate(e.target.value)}
                                    />
                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Leave empty for immediate publishing
                                    </p>
                                </div>
                                <div className="flex justify-end space-x-3">
                                    <button 
                                        type="button" 
                                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                        onClick={() => setShowDatePicker(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="button" 
                                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        onClick={handleDateSubmit}
                                    >
                                        Publish
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-4 py-4">Title</th>
                                <th scope="col" className="px-4 py-4">Date Created</th>
                                <th scope="col" className="px-4 py-4">Publish Date</th>
                                <th scope="col" className="px-4 py-4">Status</th>
                                <th scope="col" className="px-4 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">Loading...</td>
                                </tr>
                            ) : blogs.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-4">No blogs found</td>
                                </tr>
                            ) : blogs.map((blog) => (
                                <tr key={blog._id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {blog.title}
                                    </td>
                                    <td className="px-4 py-3">{new Date(blog.createdAt).toLocaleDateString()}</td>
                                    <td className="px-4 py-3">{blog.publishDate ? formatDate(blog.publishDate) : 'Not scheduled'}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                            blog.publish 
                                                ? "bg-green-100 text-green-800" 
                                                : "bg-gray-100 text-gray-800"
                                        }`}>
                                            {blog.publish ? "Published" : "Draft"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 flex items-center gap-2">
                                    <div className="flex space-x-2">
                                        <button 
                                            onClick={() => handlePublishClick(blog._id, blog.publish)}
                                            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-100 text-indigo-800 hover:bg-indigo-200 transition-colors duration-200 shadow-sm flex items-center justify-center"
                                        >
                                            <span>{blog.publish ? "✖" : "✓"}</span>
                                            <span className="ml-1">{blog.publish ? "Unpublish" : "Publish"}</span>
                                        </button>
                                        <button 
                                            onClick={() => navigate(`/update/${blog._id}`)} 
                                            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-100 text-indigo-800 hover:bg-indigo-200 transition-colors duration-200 shadow-sm flex items-center justify-center"
                                        >
                                            <span>✏️</span>
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(blog._id)} 
                                            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-100 text-indigo-800 hover:bg-indigo-200 transition-colors duration-200 shadow-sm flex items-center justify-center"
                                        >
                                            <span>🗑️</span>
                                        </button>
                                    </div>
                                </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {totalPages > 0 && renderPagination()}
            </div>

            <CategoryModal
                show={deleteCategoryModal}
                onClose={() => setDeleteCategoryModal(false)}
                title="Delete Blog"
                isDeleteModal={true}
                onDelete={handleConfirmDelete}
            />
        </div>
    );
};

export default Blogs;