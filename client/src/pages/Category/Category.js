import { useEffect, useState, useRef } from "react";
import "simple-datatables/dist/style.css";
import { useNavigate } from "react-router-dom";
import CategoryModal from "../Modal/CategoryModal";
import { DataTable } from "simple-datatables";
import { getCategories,deleteCategory,updateCategory,addCategory } from '../../service/categoryService'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Category = () => {
  const tableRef = useRef(null);
  const navigate = useNavigate();
  const backendURL = process.env.REACT_APP_BackendURL;

  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [addCategoryModal, setAddCategoryModal] = useState(false);
  const [deleteCategoryModal, setDeleteCategoryModal] = useState(false);
  const [updateCategoryModal, setUpdateCategoryModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [categoryToUpdate, setCategoryToUpdate] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [dataTableInstance, setDataTableInstance] = useState(null);

  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await getCategories();
      if (response.success) {
        setCategories(response.categories);  // Set categories from the API
        setTotalPages(response.totalPages);  // Ensure pagination is set correctly
      } else {
        console.error("Failed to fetch categories:", response.message);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setIsLoading(false);
    }
  };
  

  useEffect(() => {
    fetchCategories();
  }, [page, searchQuery, backendURL]);
  useEffect(() => {
    if (categories.length > 0 && tableRef.current) {
      // Destroy the previous DataTable instance (if any)
      if (dataTableInstance) {
        dataTableInstance.destroy();
      }
  
      // Prepare data for the DataTable
      const tableData = categories.map((category, index) => [
        index + 1,
        category.name,
        new Date(category.createdAt).toLocaleDateString(),
        `<div className="flex justify-center">
          <a class="edit-btn text-black-700 cursor-pointer" data-id="${category._id}">
            <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.232 3.232a2.5 2.5 0 013.536 0l1.768 1.768a2.5 2.5 0 010 3.536l-10.5 10.5a2 2 0 01-1.062.561l-4.5.75a.5.5 0 01-.588-.588l.75-4.5a2 2 0 01.561-1.062l10.5-10.5zm2.121 1.414a.5.5 0 00-.707 0l-10.5 10.5a.5.5 0 00-.14.265l-.561 3.371 3.371-.561a.5.5 0 00.265-.14l10.5-10.5a.5.5 0 000-.707l-1.768-1.768zm-9.646 13.95a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"></path>
            </svg>
          </a>
          <a class="delete-btn text-red-700 cursor-pointer" data-id="${category._id}">
            <svg class="w-8 h-8 inline-block" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
            </svg>
          </a>
        </div>`
      ]);
  
      // Initialize a new DataTable instance
      const newDataTable = new DataTable(tableRef.current, {
        data: {
          headings: ["#", "Name", "Created At", "Actions"],
          data: tableData,
        },
        searchable: true,
        perPageSelect: false,
        perPage: 6,
        sortable: true,
      });
  
      // Save the new DataTable instance
      setDataTableInstance(newDataTable);
  
      // Event delegation for edit and delete buttons
      tableRef.current.addEventListener("click", (e) => {
        const editButton = e.target.closest(".edit-btn");
        const deleteButton = e.target.closest(".delete-btn");
  
        if (editButton) {
          const categoryId = editButton.getAttribute("data-id");
          const category = categories.find(c => c._id === categoryId);
          setCategoryToUpdate(category);
          setNewCategoryName(category.name);
          setUpdateCategoryModal(true);
        }
  
        if (deleteButton) {
          const categoryId = deleteButton.getAttribute("data-id");
          const category = categories.find(c => c._id === categoryId);
          setCategoryToDelete(category);
          setDeleteCategoryModal(true);
        }
      });
  
    }
  }, [categories]);  

  const handleDeleteCategory = async () => {
    try {
      const result = await deleteCategory(categoryToDelete._id);
      if (result.success) {
        fetchCategories();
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
  
  const handleUpdateCategory = async () => {
    if (!newCategoryName) {
      toast.warning('Please enter a category name');
      return;
    }
    try {
      const result = await updateCategory(categoryToUpdate._id, newCategoryName);
      if (result.success) {
        fetchCategories();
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
  
  const handleAddCategory = async () => {
    if (!newCategoryName) {
      toast.warning('Please enter a category name');
      return;
    }
    try {
      const result = await addCategory(newCategoryName);
      if (result.success) {
        fetchCategories();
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
  

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold leading-none text-gray-900">Categories</h1>
          <button
            onClick={() => setAddCategoryModal(true)}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:ring-green-300"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Add
          </button>
        </div>
        <table id="category-table" ref={tableRef}>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>

      <CategoryModal
        show={addCategoryModal || updateCategoryModal}
        onClose={() => {
          setAddCategoryModal(false);
          setUpdateCategoryModal(false);
        }}
        title={addCategoryModal ? "Add New Category" : "Update Category"}
        actionButtonText={addCategoryModal ? "Add" : "Update"}
        categoryName={newCategoryName}
        setCategoryName={setNewCategoryName}
        onAction={addCategoryModal ? handleAddCategory : handleUpdateCategory}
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

export default Category;
