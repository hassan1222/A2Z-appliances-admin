import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Editor from '../Editor/Editor';
import Select from 'react-select';
import { updateBlog } from '../../service/blogService'
import { getCategories } from '../../service/categoryService'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UpdateBlog = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [fullContent, setFullContent] = useState('');
    const [headerImage, setHeaderImage] = useState(null);
    const [metaTitle, setMetaTitle] = useState('');
    const [metaDescription, setMetaDescription] = useState('');
    const [metaKeywords, setMetaKeywords] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [isImageValid, setIsImageValid] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams(); // Corrected to match URL parameter
    const backendURL = process.env.REACT_APP_BackendURL;
    useEffect(() => {
        const fetchBlogData = async () => {
            try {
                const response = await fetch(`${backendURL}/api/blogs/blogs/${id}`);
                const data = await response.json();
                
                // Log the data to inspect its structure
                console.log("API Response:", data);
    
                // Check if the response has the necessary blog fields
                if (response.ok && data) {
                    // Assuming data is the blog object directly
                    const blog = data;
    
                    setTitle(blog.title);
                    setDescription(blog.description);
                    setFullContent(blog.fullContent);
                    setMetaTitle(blog.metaTitle);
                    setMetaDescription(blog.metaDescription);
                    setMetaKeywords(blog.metaKeyword.join(', ')); 
                    setSelectedCategories(blog.categories?.map(category => ({ value: category, label: category })) || []);
                } else {
                    console.error("Error: Invalid blog data", data);
                    alert('Error fetching blog data');
                }
            } catch (error) {
                console.error('Error fetching blog:', error);
                alert('Error fetching blog');
            }
        };
    
        fetchBlogData();
    }, [id]); // Use 'id' here as the dependency for fetching data
    
    

    // Handle header image change
    const handleHeaderImageChange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                const img = new Image();
                reader.onload = (event) => {
                    img.onload = () => {
                        if (img.width === 1270 && img.height === 400) {
                            setIsImageValid(true);
                            setHeaderImage(file);
                        } else {
                            setIsImageValid(false);
                            toast.error('Image must be exactly 1270x400 pixels!');
                        }
                    };
                    img.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        };

    // Handle form submission
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !fullContent || selectedCategories.length === 0) {
        toast.error('Please fill in all required fields!');
        return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('fullContent', fullContent);
    formData.append('metaTitle', metaTitle);
    formData.append('metaDescription', metaDescription);
    formData.append('metaKeywords', metaKeywords);
    formData.append('headerImage', headerImage);
    formData.append('categories', JSON.stringify(selectedCategories.map((category) => category.label)));

    try {
        const response = await updateBlog(formData, id);

        if (response.success) {
            toast.success('Blog updated successfully!');
            setTimeout(() => navigate('/dashboard'), 3000); // Optional delay to navigate
        } else {
            toast.error(response.message || 'Failed to update blog');
        }
    } catch (error) {
        console.error('Error updating blog:', error.message);
        toast.error('An error occurred while updating the blog. Please try again.');
    }
};

      
    // Fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
              const categoriesData = await getCategories();
              if (categoriesData.success) {
                setCategories(
                  categoriesData.categories.map((category) => ({
                    value: category._id,
                    label: category.name,
                  }))
                );
              } else {
                console.error("Error fetching categories:", categoriesData.message);
                alert(categoriesData.message || "Error fetching categories");
              }
            } catch (error) {
              console.error("Error fetching categories:", error.message);
              alert("An error occurred while fetching categories. Please try again.");
            }
          };
        fetchCategories();
    }, [backendURL]);

    return (
        <div>
            <ToastContainer />
            
            <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h5 className="text-xl font-bold">Update Blog</h5>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Title and Multiselect in the same row */}
                    <div className="flex space-x-4">
                        <div className="w-1/2">
                            <div className="mb-6">
                                <label htmlFor="default-input" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    id="default-input"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    required
                                />
                            </div>
                        </div>
                        <div className="w-1/2">
                            <div className="mb-6">
                                <label htmlFor="categories" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Categories
                                </label>
                                <Select
            isMulti
            options={categories}
            value={selectedCategories} // Correct value
            onChange={(selected) => setSelectedCategories(selected)} // Update state directly
        />
                            </div>
                        </div>
                    </div>

                    {/* Description section */}
                    <div className="mb-6">
                        <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Description
                        </label>
                        <textarea
                            id="message"
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="Write your thoughts here..."
                            required
                        />
                    </div>

                    {/* Content section */}
                    <div className="col-12">
                <label className="form-label">Full Content</label>
                <Editor setEditorContent={setFullContent} initialContent={fullContent} />
              </div>

                    {/* Header Image */}
                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Header Image (1270x400)
                        </label>
                        <input
                            type="file"
                            onChange={handleHeaderImageChange}
                            className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
                        />
                        {!isImageValid && headerImage && (
                            <p className="mt-1 text-sm text-red-600">
                                Image must be exactly 1270x400 pixels
                            </p>
                        )}
                    </div>

                    {/* SEO Settings */}
                    <div className="border-t border-gray-200 pt-6">
                        <h6 className="text-lg font-medium text-gray-900 mb-4">SEO Settings</h6>

                        <div className="space-y-4">
                            <div className="mb-6">
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Meta Title
                                </label>
                                <input
                                    type="text"
                                    value={metaTitle}
                                    onChange={(e) => setMetaTitle(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Meta Description
                                </label>
                                <textarea
                                    value={metaDescription}
                                    onChange={(e) => setMetaDescription(e.target.value)}
                                    className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Meta Keywords (comma-separated)
                                </label>
                                <input
                                    type="text"
                                    value={metaKeywords}
                                    onChange={(e) => setMetaKeywords(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                        Update Blog
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UpdateBlog;
