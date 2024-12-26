const express = require('express');
const router = express.Router();
const { addCategory, getCategories, updateCategory, deleteCategory, getAllCategories } = require('../controllers/categoryController');

router.get('/categories', getCategories);

router.post('/categories', addCategory);

router.put('/categories/:categoryId', updateCategory);

router.delete('/categories/:categoryId', deleteCategory);

router.get('/getallcategories', getAllCategories);

module.exports = router;
