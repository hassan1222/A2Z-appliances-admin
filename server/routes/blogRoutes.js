const express = require('express');
const { blogAddValidationRules } = require("../config/validator");
const { validateRequest } = require("../middleware/validateRequest");
const { createBlog,deleteBlog, updateBlog,getAllBlogs  } = require("../controllers/BlogController");


const router = express.Router();


router.get("/blogs", getAllBlogs);

router.post(
    "/blogs",
    blogAddValidationRules(), 
    validateRequest,          
    createBlog                
);

router.put(
    "/blogs/:id",
    blogAddValidationRules(),
    validateRequest,          
    updateBlog                
);

router.delete("/blogs/:id", deleteBlog);

module.exports = router;
