const Blog = require('../models/Blog')

const publishScheduledPosts = async (req, res) => {
    try {
        const currentDate = new Date();
        
        // Find all blogs that are not yet published but have a publishDate in the past
        const blogsToPublish = await Blog.find({
            publish: false,
            publishDate: { $lte: currentDate, $ne: null }
        });
        
        if (blogsToPublish.length === 0) {
            return res.status(200).json({ 
                message: 'No scheduled posts to publish at this time',
                count: 0
            });
        }
        
        // Update all the blogs to published status
        const publishOperation = await Blog.updateMany(
            { _id: { $in: blogsToPublish.map(blog => blog._id) } },
            { $set: { publish: true } }
        );
        
        return res.status(200).json({
            message: `Published ${blogsToPublish.length} scheduled blog posts`,
            count: blogsToPublish.length,
            blogs: blogsToPublish.map(blog => ({
                id: blog._id,
                title: blog.title,
                publishDate: blog.publishDate
            }))
        });
    } catch (error) {
        console.error('Error publishing scheduled posts:', error);
        return res.status(500).json({ 
            message: 'Error publishing scheduled posts', 
            error: error.message 
        });
    }
};


const getBlogBySlug = async (req, res) => {
    let { slug } = req.params;

    try {
        // Normalize the slug for comparison (replace spaces with hyphens)
        const normalizedSlug = slug.replace(/-/g, ' '); // Convert dashes to spaces

        // Find the blog using case-insensitive search
        const blog = await Blog.findOne({ slug: { $regex: new RegExp(`^${normalizedSlug}$`, 'i') } });

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        return res.status(200).json(blog);
    } catch (error) {
        console.error('Error fetching blog by slug:', error);
        return res.status(500).json({ message: 'Server Error' });
    }
};
const GetAllBlogs = async (req, res) => {
    const { page = 1, limit = 4, search = "" } = req.query;

    try {
        let searchQuery;
        
        if (search) {
            searchQuery = {
                $and: [
                    { publish: true },
                    {
                        $or: [
                            { title: { $regex: search, $options: 'i' } },
                            { categories: { $regex: search, $options: 'i' } }
                        ]
                    }
                ]
            };
        } else {
            searchQuery = { publish: true };
        }

        let blogs;
        let totalBlogs;

        if (search) {
            blogs = await Blog.find(searchQuery)
                .select("title createdAt publish title slug description headerImage categories publishDate")
                .sort({ createdAt: -1 });

            totalBlogs = blogs.length;
        } else {
            // Apply pagination only when search is empty
            blogs = await Blog.find(searchQuery)
                .select("title createdAt publish title slug description headerImage categories publishDate")
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(parseInt(limit));

            totalBlogs = await Blog.countDocuments(searchQuery);
        }

        const totalPages = search ? 1 : Math.ceil(totalBlogs / limit);

        res.json({ blogs, totalPages, totalBlogs });
    } catch (error) {
        console.error("Error fetching blogs:", error);
        res.status(500).json({ message: "Error fetching blogs", error: error.message });
    }
};

const getBlogs = async (req, res) => {
    const { page = 1, limit = 4, search = '', language = '' } = req.query;

    try {
        const query = {
            $and: [
                {
                    $or: [
                        { title: { $regex: search, $options: 'i' } },
                        { tags: { $regex: search, $options: 'i' } }
                    ]
                }
            ]
        };

        // Apply language filter 
        if (language) {
            query.$and.push({ language: { $regex: new RegExp(language, 'i') } });
        }

        const blogs = await Blog.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .select('title createdAt publish publishDate'); // Only fetch title and createdAt

        const totalBlogs = await Blog.countDocuments(query);
        const totalPages = Math.ceil(totalBlogs / limit);

        res.json({ blogs, totalPages, totalBlogs });
    } catch (error) {
        console.error('Error fetching blogs:', error); // Log the error to the console
        res.status(500).json({ message: 'Error fetching blogs', error: error.message });
    }
};



const createBlog = async (req, res) => {
    try {
        const { 
            title, slug, description, fullContent, 
            metaTitle, metaDescription, metaKeywords, categories, alt, publish 
        } = req.body;

        if (!slug) {
            return res.status(400).json({ message: "Slug is required" });
        }

        // Ensure the slug is unique
        const existingBlog = await Blog.findOne({ slug });
        if (existingBlog) {
            return res.status(400).json({ message: "Slug must be unique" });
        }

        const processedMetaKeywords = metaKeywords 
            ? metaKeywords.split(',').map(tag => tag.trim()) 
            : [];  

        const categoryLabels = Array.isArray(categories) ? categories : JSON.parse(categories);

        const newBlog = new Blog({
            title,
            slug,  // Now explicitly provided in the request
            description,
            fullContent,
            metaTitle,
            metaDescription,
            metaKeyword: processedMetaKeywords,  
            headerImage: req.file ? req.file.location : null,
            alt: alt || '', // Default to empty string if not provided
            categories: categoryLabels,
            publish: publish !== undefined ? publish : false, // Default to false
        });

        await newBlog.save();
        res.status(201).json({ message: 'Blog added successfully!', blog: newBlog });
    } catch (error) {
        console.error('Error adding blog:', error);
        res.status(500).json({ message: 'Error adding blog', error: error.message });
    }
};



const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { 
            title, slug, description, fullContent, 
            metaTitle, metaDescription, metaKeywords, categories, alt, publish 
        } = req.body;

        const updatedData = {};

        if (title) updatedData.title = title;
        if (slug) {
            const existingBlog = await Blog.findOne({ slug, _id: { $ne: id } });
            if (existingBlog) {
                return res.status(400).json({ message: 'Slug must be unique' });
            }
            updatedData.slug = slug;
        }
        if (description) updatedData.description = description;
        if (fullContent) updatedData.fullContent = fullContent;
        if (metaTitle) updatedData.metaTitle = metaTitle;
        if (metaDescription) updatedData.metaDescription = metaDescription;
        if (publish !== undefined) updatedData.publish = publish; // Handle publish status update

        if (metaKeywords) {
            updatedData.metaKeyword = metaKeywords.split(',').map(keyword => keyword.trim());
        }

        if (categories) {
            updatedData.categories = Array.isArray(categories) ? categories : JSON.parse(categories);
        }

        if (req.file) {
            updatedData.headerImage = req.file.location;
        }

        if (alt) {
            updatedData.alt = alt;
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
  


  const togglePublish = async (req, res) => {
    try {
        const { id } = req.params;
        const { publishDate } = req.body; // Get publishDate from request body
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        if (!blog.publish) {
            // If currently unpublished and publishDate is provided, schedule publishing
            if (publishDate) {
                const providedDate = new Date(publishDate);
                const currentDate = new Date();

                if (providedDate > currentDate) {
                    // Future date: Set publishDate but do not publish yet
                    blog.publishDate = providedDate;
                } else {
                    // Past or current date: Publish immediately
                    blog.publish = true;
                    blog.publishDate = providedDate;
                }
            } else {
                // No date provided: Publish immediately with current date
                blog.publish = true;
                blog.publishDate = new Date();
            }
        } else {
            // If currently published, unpublish and clear publishDate
            blog.publish = false;
            blog.publishDate = null;
        }

        await blog.save();

        res.status(200).json({ 
            message: `Blog ${blog.publish ? 'published' : 'unpublished'} successfully`, 
            blog 
        });
    } catch (error) {
        console.error('Error toggling publish status:', error);
        res.status(500).json({ message: 'Error toggling publish status', error: error.message });
    }
};
  module.exports = { createBlog,deleteBlog, updateBlog,getBlogById,GetAllBlogs, togglePublish, 
    getBlogs,
    getBlogBySlug,
    publishScheduledPosts,
};