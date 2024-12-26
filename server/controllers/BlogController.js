const Blog = require('../models/Blog')


const getAllBlogs = async (req, res) => {
  try {
    
    const page = parseInt(req.query.page) || 1; 
    const limit = parseInt(req.query.limit) || 10; 
    const skip = (page - 1) * limit; 

    const blogs = await Blog.find()
      .sort({ createdAt: -1 }) 
      .skip(skip)
      .limit(limit);

    const totalBlogs = await Blog.countDocuments();

    res.status(200).json({
      blogs,
      totalBlogs,
      totalPages: Math.ceil(totalBlogs / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const createBlog = async (req, res) => {
    try {
      const { title, category, description, metaTitle, metaDescription, metaKeyword } = req.body;
  
      const newBlog = new Blog({
        title,
        category,
        description,
        metaTitle,
        metaDescription,
        metaKeyword,
      });
  
      const savedBlog = await newBlog.save();
      res.status(201).json({ message: "Blog created successfully", blog: savedBlog });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  };


  const updateBlog = async (req, res) => {
    try {
      const { id } = req.params;
      const {
        title,
        category,
        description,
        metaTitle,
        metaDescription,
        metaKeyword,
      } = req.body;
  
      // Find and update the blog by ID
      const updatedBlog = await Blog.findByIdAndUpdate(
        id,
        {
          title,
          category,
          description,
          metaTitle,
          metaDescription,
          metaKeyword,
        },
        { new: true, runValidators: true } // Return updated document and run validations
      );
  
      if (!updatedBlog) {
        return res.status(404).json({ message: "Blog not found" });
      }
  
      res.status(200).json({ message: "Blog updated successfully", blog: updatedBlog });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  };
  


  const deleteBlog = async (req, res) => {
    try {
      const { id } = req.params;
  
      const blog = await Blog.findByIdAndDelete(id);
  
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }
  
      res.status(200).json({ message: "Blog deleted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  };
  
  module.exports = { createBlog,deleteBlog, updateBlog,getAllBlogs};