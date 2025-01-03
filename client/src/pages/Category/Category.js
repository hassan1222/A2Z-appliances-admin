import { useEffect, useState, useRef } from "react";
import "simple-datatables/dist/style.css";
import { useNavigate } from "react-router-dom";
import CategoryModal from "../Modal/CategoryModal";
import { DataTable } from "simple-datatables";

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
      const response = await fetch(
        `${backendURL}/api/getallcategories`
      );
      if (response.ok) {
        const result = await response.json();
        setCategories(result.categories);
        setTotalPages(result.totalPages);  // Set the total pages from backend response
      } else {
        console.error("Failed to fetch categories:", response.statusText);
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
        `<button class="edit-btn" data-id="${category._id}">
            <svg class="w-4 h-4 inline-block" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 13v3h3l9-9-3-3L4 13zm12-9l-3-3-2 2 3 3 2-2z"/>
            </svg> Edit
          </button>
          <button class="delete-btn" data-id="${category._id}">
            <svg class="w-4 h-4 inline-block" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 6h8v10H6zM5 4h10v2H5z"/>
            </svg> Delete
          </button>`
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
    }
  }, [categories]); // This effect runs when `categories` changes

  const handleDeleteCategory = async () => {
    try {
      const response = await fetch(`${backendURL}/api/categories/${categoryToDelete._id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        fetchCategories();
        setDeleteCategoryModal(false);
      } else {
        console.error("Failed to delete category");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleUpdateCategory = async () => {
    if (!newCategoryName) return;
    try {
      const response = await fetch(`${backendURL}/api/categories/${categoryToUpdate._id}`, {
        method: "PUT",
        body: JSON.stringify({ name: newCategoryName }),
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
        fetchCategories();
        setUpdateCategoryModal(false);
        setNewCategoryName("");
      } else {
        console.error("Failed to update category");
      }
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName) return;
    try {
      const response = await fetch(`${backendURL}/api/categories`, {
        method: "POST",
        body: JSON.stringify({ name: newCategoryName }),
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
        fetchCategories();
        setAddCategoryModal(false);
        setNewCategoryName("");
      } else {
        console.error("Failed to add category");
      }
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  return (
    <div>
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
