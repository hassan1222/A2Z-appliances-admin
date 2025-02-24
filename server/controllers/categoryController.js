const Category = require('../models/category');

const addCategory = async (req, res) => {
    const { name } = req.body;
    try {
        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({ message: 'Category already exists' });
        }

        const category = new Category({ name });
        await category.save();
        res.status(201).json({ success: true, category });
    } catch (error) {
        res.status(500).json({ message: 'Error adding category', error });
    }
};

const getCategories = async (req, res) => {
    const { page = 1, limit = 4 } = req.query;
    const skip = (page - 1) * limit;

    try {
        const categories = await Category.find()
            .skip(skip)
            .limit(parseInt(limit))
            .sort({ createdAt: -1 }); 

        const totalCategories = await Category.countDocuments();
        const totalPages = Math.ceil(totalCategories / limit);

        res.json({ categories, totalPages });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching categories', error });
    }
};



const getAllCategories = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 4;
        const searchTerm = req.query.search || '';

        // Create a search query
        const searchQuery = searchTerm 
            ? { name: { $regex: searchTerm, $options: 'i' } } 
            : {};

        // If searching, return all matching results without pagination
        if (searchTerm) {
            const categories = await Category.find(searchQuery).sort({ createdAt: -1 });
            return res.json({ 
                success: true, 
                categories,
                totalPages: 1,
                totalCategories: categories.length
            });
        }

        // Pagination with sorting
        const totalCategories = await Category.countDocuments(searchQuery);
        const totalPages = Math.ceil(totalCategories / limit);

        const categories = await Category.find(searchQuery)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.json({ 
            success: true, 
            categories,
            totalPages,
            totalCategories
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: 'Error fetching categories', 
            error: error.message 
        });
    }
};


const updateCategory = async (req, res) => {
    const { categoryId } = req.params;
    const { name } = req.body;
    
    try {
        const category = await Category.findById(categoryId);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        category.name = name || category.name;
        await category.save();

        res.json({ success: true, category });
    } catch (error) {
        res.status(500).json({ message: 'Error updating category', error });
    }
};

// Delete Category
const deleteCategory = async (req, res) => {
    const { categoryId } = req.params;

    try {
        const category = await Category.findByIdAndDelete(categoryId);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        res.json({ success: true, message: 'Category deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting category', error });
    }
};

module.exports = {
    addCategory,
    getCategories,
    updateCategory,
    deleteCategory,
    getAllCategories
};

