import { DataTable } from "simple-datatables";
import { useEffect,useRef ,useState} from 'react';
import "simple-datatables/dist/style.css";
import { useNavigate } from 'react-router-dom';
import { Modal } from 'flowbite-react';
import CategoryModal from '../Modal/CategoryModal'

const Category = () => {

  const tableRef = useRef(null);


  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [addCategoryModal, setAddCategoryModal] = useState(false);
  const [deleteCategoryModal, setDeleteCategoryModal] = useState(false);
  const [updateCategoryModal, setUpdateCategoryModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [categoryToUpdate, setCategoryToUpdate] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const navigate = useNavigate();
  const backendURL = process.env.REACT_APP_BackendURL;


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${backendURL}/api/categories?page=${page}&limit=4&search=${searchQuery}`
        );
 
        const result = await response.json();
        const categories = result.categories || [];
 
        // console.log("Fetched Blogs:", blogs);
 
        const tableData = {
          headings: ["#", "Name", "Date"],
          data: categories.map((category) => [category.id, category.name, category.createdAt]),
        };
 
        console.log("Table Data:", tableData);
 
        if (tableRef.current) {
          new DataTable(tableRef.current, {
            data: tableData,
            searchable: false,
            perPageSelect: false,
            sortable: true,
          });
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
 
    fetchCategories();
  }, [backendURL, page, searchQuery]);



  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${backendURL}/api/categories?page=${page}&limit=4&search=${searchQuery}`
        );
        if (response.ok) {
          const result = await response.json();
          setCategories(result.categories);
          setTotalPages(result.totalPages);
        } else {
          console.error('Failed to fetch categories:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, [page, searchQuery, backendURL]);

  const handleDeleteCategory = async () => {
    try {
      const response = await fetch(`${backendURL}/api/categories/${categoryToDelete._id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setCategories(categories.filter((category) => category._id !== categoryToDelete._id));
        setDeleteCategoryModal(false);
      } else {
        console.error('Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  const handleUpdateCategory = async () => {
    if (!newCategoryName) return;
    try {
      const response = await fetch(`${backendURL}/api/categories/${categoryToUpdate._id}`, {
        method: 'PUT',
        body: JSON.stringify({ name: newCategoryName }),
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        setCategories(
          categories.map((category) =>
            category._id === categoryToUpdate._id
              ? { ...category, name: newCategoryName }
              : category
          )
        );
        setUpdateCategoryModal(false);
        setNewCategoryName('');
      } else {
        console.error('Failed to update category');
      }
    } catch (error) {
      console.error('Error updating category:', error);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName) return;
    try {
      const response = await fetch(`${backendURL}/api/categories`, {
        method: 'POST',
        body: JSON.stringify({ name: newCategoryName }),
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        const newCategory = await response.json();
        setCategories([newCategory.category, ...categories]);
        setAddCategoryModal(false);
        setNewCategoryName('');
      } else {
        console.error('Failed to add category');
      }
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };

  return (
    <div>
       <div class="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold leading-none text-gray-900">Categories</h1>
            <button
              onClick={() => setAddCategoryModal(true)}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:ring-green-300"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add
            </button>
          </div>
      <table id="blog-table" ref={tableRef}>
         <thead>
            <tr>
                  <th>
                     <span class="flex items-center">
                        #
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
                  <th>
                     <span class="flex items-center">
                        Name
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
                  <th>
                     <span class="flex items-center">
                        Created At
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
                  <th>
                     <span class="flex items-center">
                        Actions
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
            </tr>
         </thead>
         <tbody  >
           
         </tbody>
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

    </div>
    // <div className="p-4 bg-gray-50 min-h-screen">
    //   <div className="mx-auto max-w-screen-xl">
    //     {/* Header Section */}
    //     <div className="p-4 bg-white rounded-lg shadow sm:p-6 xl:p-8 mb-4">
    //       <div className="flex items-center justify-between mb-4">
    //         <h1 className="text-xl font-bold leading-none text-gray-900">Categories</h1>
    //         <button
    //           onClick={() => setAddCategoryModal(true)}
    //           className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:ring-green-300"
    //         >
    //           <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
    //             <path
    //               fillRule="evenodd"
    //               d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
    //               clipRule="evenodd"
    //             />
    //           </svg>
    //           Add Category
    //         </button>
    //       </div>

          

    //       {/* Table */}
    //       <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
    //         <table className="w-full text-sm text-left text-gray-500">
    //           <thead className="text-xs text-gray-700 uppercase bg-gray-50">
    //             <tr>
    //               <th scope="col" className="px-6 py-3">#</th>
    //               <th scope="col" className="px-6 py-3">Name</th>
    //               <th scope="col" className="px-6 py-3">Date Created</th>
    //               <th scope="col" className="px-6 py-3">Actions</th>
    //             </tr>
    //           </thead>
    //           <tbody>
    //             {categories.map((category, index) => (
    //               <tr key={category._id} className="bg-white border-b hover:bg-gray-50">
    //                 <td className="px-6 py-4">{index + 1 + (page - 1) * 4}</td>
    //                 <td className="px-6 py-4 font-medium text-gray-900">{category.name}</td>
    //                 <td className="px-6 py-4">{new Date(category.createdAt).toLocaleDateString()}</td>
    //                 <td className="px-6 py-4">
    //                   <button
    //                     onClick={() => {
    //                       setCategoryToUpdate(category);
    //                       setNewCategoryName(category.name);
    //                       setUpdateCategoryModal(true);
    //                     }}
    //                     className="font-medium text-white bg-green-600 hover:bg-green-700 mr-3 px-3 py-2 rounded"
    //                   >
    //                     Update
    //                   </button>
    //                   <button
    //                     onClick={() => {
    //                       setCategoryToDelete(category);
    //                       setDeleteCategoryModal(true);
    //                     }}
    //                     className="font-medium text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
    //                   >
    //                     Delete
    //                   </button>
    //                 </td>
    //               </tr>
    //             ))}
    //           </tbody>
    //         </table>
    //       </div>

    //       {/* Pagination */}
    //       <div className="flex items-center justify-center space-x-2 mt-4">
    //         <button
    //           onClick={() => setPage((p) => Math.max(1, p - 1))}
    //           disabled={page === 1}
    //           className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-gray-300 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
    //         >
    //           Previous
    //         </button>
    //         {[...Array(totalPages)].map((_, i) => (
    //           <button
    //             key={i}
    //             onClick={() => setPage(i + 1)}
    //             className={`px-3 py-2 text-sm font-medium rounded-lg ${
    //               page === i + 1
    //                 ? 'text-white bg-green-700 hover:bg-green-800'
    //                 : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700'
    //             }`}
    //           >
    //             {i + 1}
    //           </button>
    //         ))}
    //         <button
    //           onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
    //           disabled={page === totalPages}
    //           className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-gray-300 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
    //         >
    //           Next
    //         </button>
    //       </div>
    //     </div>
    //   </div>

    //   {/* Modal for Adding Category */}
    //   <Modal show={addCategoryModal} onClose={() => setAddCategoryModal(false)}>
    //     <Modal.Header>Add New Category</Modal.Header>
    //     <Modal.Body>
    //       <div>
    //         <input
    //           type="text"
    //           value={newCategoryName}
    //           onChange={(e) => setNewCategoryName(e.target.value)}
    //           className="block w-full p-2 border border-gray-300 rounded-lg"
    //           placeholder="Category name"
    //         />
    //       </div>
    //     </Modal.Body>
    //     <Modal.Footer>
    //       <button
    //         onClick={handleAddCategory}
    //         className="px-4 py-2 text-white bg-green-600 rounded-lg"
    //       >
    //         Add
    //       </button>
    //       <button
    //         onClick={() => setAddCategoryModal(false)}
    //         className="px-4 py-2 text-white bg-gray-500 rounded-lg"
    //       >
    //         Cancel
    //       </button>
    //     </Modal.Footer>
    //   </Modal>

    //   {/* Modal for Deleting Category */}
    //   <Modal show={deleteCategoryModal} onClose={() => setDeleteCategoryModal(false)}>
    //     <Modal.Header>Confirm Deletion</Modal.Header>
    //     <Modal.Body>
    //       <p>Are you sure you want to delete this category?</p>
    //     </Modal.Body>
    //     <Modal.Footer>
    //       <button
    //         onClick={handleDeleteCategory}
    //         className="px-4 py-2 text-white bg-red-600 rounded-lg"
    //       >
    //         Delete
    //       </button>
    //       <button
    //         onClick={() => setDeleteCategoryModal(false)}
    //         className="px-4 py-2 text-white bg-gray-500 rounded-lg"
    //       >
    //         Cancel
    //       </button>
    //     </Modal.Footer>
    //   </Modal>

    //   {/* Modal for Updating Category */}
    //   <Modal show={updateCategoryModal} onClose={() => setUpdateCategoryModal(false)}>
    //     <Modal.Header>Update Category</Modal.Header>
    //     <Modal.Body>
    //       <div>
    //         <input
    //           type="text"
    //           value={newCategoryName}
    //           onChange={(e) => setNewCategoryName(e.target.value)}
    //           className="block w-full p-2 border border-gray-300 rounded-lg"
    //           placeholder="Category name"
    //         />
    //       </div>
    //     </Modal.Body>
    //     <Modal.Footer>
    //       <button
    //         onClick={handleUpdateCategory}
    //         className="px-4 py-2 text-white bg-green-600 rounded-lg"
    //       >
    //         Update
    //       </button>
    //       <button
    //         onClick={() => setUpdateCategoryModal(false)}
    //         className="px-4 py-2 text-white bg-gray-500 rounded-lg"
    //       >
    //         Cancel
    //       </button>
    //     </Modal.Footer>
    //   </Modal>
    // </div>
  );
};

export default Category;
