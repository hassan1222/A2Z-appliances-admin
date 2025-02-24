const BASE_URL = process.env.REACT_APP_BackendURL;

const getAllBlogs = async () => {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs/blogs`);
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

const addblog = async (blogData) => {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs/blogs`, {
      method: "POST",
      body: blogData, // FormData handles multipart/form-data
    });

    if (!response.ok) {
      throw new Error(`Failed to add blog: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
};

const updateBlog = async (formData, id) => {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs/blogs/${id}`, {
      method: 'PUT',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update the blog');
    }

    const result = await response.json();
    return { success: true, data: result };
  } catch (error) {
    console.error('Error updating blog:', error.message);
    return { success: false, message: error.message };
  }
};
const deleteBlog = async (blogId) => {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs/blogs/${blogId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete the blog');
    }

    return { success: true, message: 'Blog deleted successfully' };
  } catch (error) {
    console.error('Error in deleteBlog function:', error.message);
    return { success: false, message: error.message };
  }
};

const getAllBlogsWithParams = async (page = 1, limit = 4, search = '') => {
  try {
      const response = await fetch(
          `${BASE_URL}/api/blogs/blogs/?page=${page}&limit=${limit}&search=${search}`
      );

      if (!response.ok) {
          throw new Error(`Failed to fetch blogs: ${response.statusText}`);
      }

      const result = await response.json();
      return result;
  } catch (error) {
      throw error;
  }
};


export { getAllBlogs,addblog,updateBlog,deleteBlog,getAllBlogsWithParams };