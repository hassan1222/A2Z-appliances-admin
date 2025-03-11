import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Editor from '../Editor/Editor';
import Select from 'react-select';
import { updateBlog } from '../../service/blogService';
import { getAllCategories } from '../../service/categoryService';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UpdateBlog = () => {
    const [title, setTitle] = useState('');
    const [slug, setSlug] = useState('');
    const [description, setDescription] = useState('');
    const [fullContent, setFullContent] = useState('');
    const [headerImage, setHeaderImage] = useState(null);
    const [alt, setAlt] = useState('');
    const [metaTitle, setMetaTitle] = useState('');
    const [metaDescription, setMetaDescription] = useState('');
    const [metaKeywords, setMetaKeywords] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [publish, setPublish] = useState(false);
    const [headerImageUrl, setHeaderImageUrl] = useState('');

    const navigate = useNavigate();
    const { id } = useParams();
    const backendURL = process.env.REACT_APP_BackendURL;

    useEffect(() => {
        const fetchBlogData = async () => {
            try {
                const response = await fetch(`${backendURL}/api/blogs/blogs/${id}`);
                const data = await response.json();
    
                if (response.ok && data) {
                    const blog = data;
                    setTitle(blog.title);
                    setSlug(blog.slug);
                    setDescription(blog.description);
                    setFullContent(blog.fullContent);
                    setAlt(blog.alt || '');
                    setMetaTitle(blog.metaTitle);
                    setMetaDescription(blog.metaDescription);
                    setMetaKeywords(blog.metaKeyword.join(', '));
                    setSelectedCategories(blog.categories?.map(category => ({ value: category, label: category })) || []);
                    setPublish(blog.publish || false);
    
                    // Check if headerImage is provided and set the correct URL
                    if (blog.headerImage) {
                        console.log("Header Image URL from API:", blog.headerImage); // Debugging log
                        setHeaderImageUrl(blog.headerImage.startsWith('http') ? blog.headerImage : `${backendURL}/${blog.headerImage}`);
                    }
                } else {
                    toast.error('Error fetching blog data');
                }
            } catch (error) {
                console.error('Error fetching blog:', error);
                toast.error('Error fetching blog');
            }
        };
    
        fetchBlogData();
    }, [id, backendURL]);
    

    const handleHeaderImageChange = (e) => {
        const file = e.target.files[0];
        
        if (file) {
            setHeaderImage(file);
            
            // Create a URL for the preview
            const reader = new FileReader();
            reader.onload = (event) => {
                setHeaderImageUrl(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !slug || !description || !fullContent || selectedCategories.length === 0) {
            toast.error('Please fill in all required fields!');
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        formData.append('slug', slug);
        formData.append('description', description);
        formData.append('fullContent', fullContent);
        formData.append('metaTitle', metaTitle);
        formData.append('metaDescription', metaDescription);
        formData.append('metaKeywords', metaKeywords);
        formData.append('alt', alt);
        formData.append('publish', publish);
        formData.append('categories', JSON.stringify(selectedCategories.map(category => category.label)));

        if (headerImage) {
            formData.append('headerImage', headerImage);
        }

        try {
            const response = await updateBlog(formData, id);
            if (response.success) {
                toast.success('Blog updated successfully!');
                setTimeout(() => navigate('/dashboard'), 2000);
            } else {
                toast.error(response.message || 'Failed to update blog');
            }
        } catch (error) {
            toast.error('An error occurred while updating the blog. Please try again.');
        }
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const categoriesData = await getAllCategories();
                if (categoriesData.success) {
                    setCategories(
                        categoriesData.categories.map((category) => ({
                            value: category._id,
                            label: category.name,
                        }))
                    );
                } else {
                    toast.error(categoriesData.message || 'Error fetching categories');
                }
            } catch (error) {
                toast.error('An error occurred while fetching categories.');
            }
        };

        fetchCategories();
    }, []);

    return (
        <div>
            <ToastContainer />
            <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h5 className="text-xl font-bold">Update Blog</h5>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Title & Slug */}
                    <div className="flex space-x-4">
                        <div className="w-1/2">
                            <label className="block mb-2 text-sm font-medium">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                required
                            />
                        </div>
                        <div className="w-1/2">
                            <label className="block mb-2 text-sm font-medium">Slug</label>
                            <input
                                type="text"
                                value={slug}
                                onChange={(e) => setSlug(e.target.value)}
                                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                required
                            />
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium">Categories</label>
                        <Select
                            isMulti
                            options={categories}
                            value={selectedCategories}
                            onChange={setSelectedCategories}
                            placeholder="Select Categories"
                        />
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium">Description</label>
                        <textarea
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            required
                        />
                    </div>

                    {/* Content */}
                    <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium">Content</label>
                        <Editor setEditorContent={setFullContent} initialContent={fullContent} />
                    </div>

                   {/* Header Image & Alt Text */}
<div className="flex space-x-4">
    <div className="w-1/2">
        <label className="block mb-2 text-sm font-medium">Header Image</label>
        <input
            type="file"
            onChange={handleHeaderImageChange}
            className="mb-2"
        />
        {headerImageUrl && (
            <div className="mt-2">
                <p className="text-sm font-medium mb-1">Current image:</p>
                <img 
                    src={headerImageUrl} 
                    alt="Header preview" 
                    className="max-h-40 border rounded"
                />
            </div>
        )}
    </div>
    <div className="w-1/2">
        <label className="block mb-2 text-sm font-medium">Image Alt Text</label>
        <input
            type="text"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
        />
    </div>
</div>

                    {/* SEO Settings */}
                    <div className="border-t border-gray-200 pt-6">
                        <h6 className="text-lg font-medium">SEO Settings</h6>
                        <div className="mt-4 space-y-4">
                            <div>
                                <label className="block mb-2 text-sm font-medium">Meta Title</label>
                                <input
                                    type="text"
                                    value={metaTitle}
                                    onChange={(e) => setMetaTitle(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                />
                            </div>
                            <div>
                                <label className="block mb-2 text-sm font-medium">Meta Description</label>
                                <textarea
                                    rows="3"
                                    value={metaDescription}
                                    onChange={(e) => setMetaDescription(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                />
                            </div>
                            <div>
                                <label className="block mb-2 text-sm font-medium">Meta Keywords (comma-separated)</label>
                                <input
                                    type="text"
                                    value={metaKeywords}
                                    onChange={(e) => setMetaKeywords(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg">
                        Update Blog
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UpdateBlog;