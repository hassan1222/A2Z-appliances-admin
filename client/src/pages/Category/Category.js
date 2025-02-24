import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CategoryModal from "../Modal/CategoryModal";
import { 
  getCategories, 
  deleteCategory, 
  updateCategory, 
  addCategory 
} from '../../service/categoryService';

const Categories = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalCategories, setTotalCategories] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [deleteCategoryModal, setDeleteCategoryModal] = useState(false);
    const [updateCategoryModal, setUpdateCategoryModal] = useState(false);
    const [addCategoryModal, setAddCategoryModal] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [categoryToUpdate, setCategoryToUpdate] = useState(null);
    const [newCategoryName, setNewCategoryName] = useState("");

    // Fetch categories with pagination and search
    const fetchCategories = async (page = 1) => {
        setIsLoading(true);
        try {
            const response = await getCategories(
                searchTerm ? undefined : page, 
                searchTerm ? undefined : 3, 
                searchTerm
            );
    
            setCategories(response.categories);
            setTotalPages(response.totalPages);
            setTotalCategories(response.totalCategories || response.categories.length);
        } catch (error) {
            toast.error("Failed to fetch categories");
            console.error("Error fetching categories:", error);
        }
        setIsLoading(false);
    };
    
    useEffect(() => {
        fetchCategories(currentPage);
    }, [currentPage, searchTerm]);

    const handleAddCategory = async () => {
        if (!newCategoryName) {
            toast.warning('Please enter a category name');
            return;
        }
        try {
            const result = await addCategory(newCategoryName);
            if (result.success) {
                fetchCategories(currentPage);
                setAddCategoryModal(false);
                setNewCategoryName("");
                toast.success('Category added successfully!');
            } else {
                toast.error(result.message || "Failed to add category");
            }
        } catch (error) {
            console.error("Error adding category:", error.message);
            toast.error("An error occurred while adding the category");
        }
    };

    const handleUpdateCategory = async () => {
        if (!newCategoryName) {
            toast.warning('Please enter a category name');
            return;
        }
        try {
            const result = await updateCategory(categoryToUpdate._id, newCategoryName);
            if (result.success) {
                fetchCategories(currentPage);
                setUpdateCategoryModal(false);
                setNewCategoryName("");
                toast.success('Category updated successfully!');
            } else {
                toast.error(result.message || "Failed to update category");
            }
        } catch (error) {
            console.error("Error updating category:", error.message);
            toast.error("An error occurred while updating the category");
        }
    };

    const handleDeleteCategory = async () => {
        try {
            const result = await deleteCategory(categoryToDelete._id);
            if (result.success) {
                fetchCategories(currentPage);
                setDeleteCategoryModal(false);
                toast.success('Category deleted successfully!');
            } else {
                toast.error(result.message || "Failed to delete category");
            }
        } catch (error) {
            console.error("Error deleting category:", error.message);
            toast.error("An error occurred while deleting the category");
        }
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
                    Showing <span className="font-medium">{categories.length}</span> of{" "}
                    <span className="font-medium">{totalCategories}</span> results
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
                                    placeholder="Search categories"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </form>
                    </div>
                    <button
                        onClick={() => setAddCategoryModal(true)}
                        className="text-white bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-4 py-2"
                    >
                        Add Category
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-4 py-4">#</th>
                                <th scope="col" className="px-4 py-4">Name</th>
                                <th scope="col" className="px-4 py-4">Created At</th>
                                <th scope="col" className="px-4 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-4">Loading...</td>
                                </tr>
                            ) : categories.map((category, index) => (
                                <tr 
                                    key={category._id} 
                                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                                >
                                    <td className="px-4 py-3">
                                        {(currentPage - 1) * 6 + index + 1}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {category.name}
                                    </td>
                                    <td className="px-4 py-3">
                                        {new Date(category.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-3 flex items-center gap-2">
                                        <button 
                                            onClick={() => {
                                                setCategoryToUpdate(category);
                                                setNewCategoryName(category.name);
                                                setUpdateCategoryModal(true);
                                            }} 
                                            className="text-blue-600 hover:text-blue-900"
                                        >
                                            ✏️
                                        </button>
                                        <button 
                                            onClick={() => {
                                                setCategoryToDelete(category);
                                                setDeleteCategoryModal(true);
                                            }} 
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {renderPagination()}
            </div>

            <CategoryModal
                show={addCategoryModal}
                onClose={() => setAddCategoryModal(false)}
                title="Add New Category"
                actionButtonText="Add"
                categoryName={newCategoryName}
                setCategoryName={setNewCategoryName}
                onAction={handleAddCategory}
            />

            <CategoryModal
                show={updateCategoryModal}
                onClose={() => setUpdateCategoryModal(false)}
                title="Update Category"
                actionButtonText="Update"
                categoryName={newCategoryName}
                setCategoryName={setNewCategoryName}
                onAction={handleUpdateCategory}
            />

            <CategoryModal
                show={deleteCategoryModal}
                onClose={() => setDeleteCategoryModal(false)}
                title="Delete Category"
                isDeleteModal={true}
                onDelete={handleDeleteCategory}
            />
        </div>
    );
};

export default Categories;