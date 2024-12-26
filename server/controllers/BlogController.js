const Blog = require('../models/Blog')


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
  
  module.exports = { createBlog };