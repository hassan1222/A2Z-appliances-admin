const BASE_URL = process.env.REACT_APP_BackendURL;

const getAllBlogs = async (page, limit, searchQuery = "", language = "english") => {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs/blogs?page=${page}&limit=${limit}&search=${searchQuery}&language=${language}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch blogs: ${response.statusText}`);
      }
      const result = await response.json();
      return result; 

    } catch (error) {
    //   console.error("Error fetching blogs:", error);
      throw error;
    }
};

module.exports = { createBlog,deleteBlog, updateBlog,getAllBlogs,getBlogById};