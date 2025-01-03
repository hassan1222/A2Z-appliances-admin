const Blog = require('../models/Blog')


// const getAllBlogs = async (req, res) => {
//   const { page = 1, limit = 9, search = '' } = req.query;

//   try {
//       const query = {
//           $or: [
//               { title: { $regex: search, $options: 'i' } },
//               { tags: { $regex: search, $options: 'i' } }
//           ]
//       };

//       const blogs = await Blog.find(query)
//           .sort({ createdAt: -1 })
//           .skip((page - 1) * limit)
//           .limit(limit);

//       const totalBlogs = await Blog.countDocuments(query);
//       const totalPages = Math.ceil(totalBlogs / limit);

//       res.json({ blogs, totalPages, totalBlogs });
//   } catch (error) {
//       console.error('Error fetching blogs:', error); // Log the error to the console
//       res.status(500).json({ message: 'Error fetching blogs', error: error.message });
//   }
// };


const createBlog = async (req, res) => {
    try {
        const { 
            title, description, fullContent, 
            metaTitle, metaDescription, metaKeywords, categories 
        } = req.body;

        const processedMetaKeywords = metaKeywords ? 
            metaKeywords.split(',').map(tag => tag.trim()) : [];  

        const categoryLabels = Array.isArray(categories) ? categories : JSON.parse(categories);

        const newBlog = new Blog({
            title,
            description,
            fullContent,
            metaTitle,
            metaDescription,
            metaKeyword: processedMetaKeywords,  
            headerImage: req.file ? req.file.location : null,
            categories: categoryLabels,
        });

        await newBlog.save();
        res.status(201).json({ message: 'Blog added successfully!', blog: newBlog });
    } catch (error) {
        console.error('Error adding blog:', error);
        res.status(500).json({ message: 'Error adding blog', error: error.message });
    }
};

const getAllBlogs = async (req, res) => {
    try {
        // You can sort by any field, here we are sorting by `createdAt` in descending order
        const blogs = await Blog.find().sort({ createdAt: -1 });

        res.status(200).json({ message: 'Blogs retrieved successfully!', blogs });
    } catch (error) {
        console.error('Error retrieving blogs:', error);
        res.status(500).json({ message: 'Error retrieving blogs', error: error.message });
    }
};


const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            title, description, fullContent, 
            metaTitle, metaDescription, metaKeywords, categories
        } = req.body;

        const updatedData = {};

        if (title) updatedData.title = title;
        if (description) updatedData.description = description;
        if (fullContent) updatedData.fullContent = fullContent;
        if (metaTitle) updatedData.metaTitle = metaTitle;
        if (metaDescription) updatedData.metaDescription = metaDescription;

        if (metaKeywords) {
            updatedData.metaKeyword = metaKeywords.split(',').map(keyword => keyword.trim());
        }

        if (categories) {
            updatedData.categories = Array.isArray(categories)
                ? categories
                : JSON.parse(categories); 
        }

        if (req.file) {
            updatedData.headerImage = req.file.location; 
        }

        const updatedBlog = await Blog.findByIdAndUpdate(id, updatedData, { new: true });

        if (!updatedBlog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        res.status(200).json({ message: 'Blog updated successfully', blog: updatedBlog });
    } catch (error) {
        console.error('Error updating blog:', error);
        res.status(500).json({ message: 'Error updating blog', error: error.message });
    }
};


const getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });

        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching blog', error: error.message });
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
  
  module.exports = { createBlog,deleteBlog, updateBlog,getAllBlogs,getBlogById};