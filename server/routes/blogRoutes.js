const express = require('express');
const { blogAddValidationRules } = require("../config/validator");
const { validateRequest } = require("../middleware/validateRequest");
const { createBlog,deleteBlog, updateBlog,getBlogById,GetAllBlogs,togglePublish, 
    getBlogs,
    getBlogBySlug,
    publishScheduledPosts  } = require("../controllers/BlogController");


const router = express.Router();

const multer = require('multer');
const multerS3 = require('multer-s3');
const dotenv = require('dotenv');
const { S3Client } = require('@aws-sdk/client-s3');

dotenv.config();

const s3 = new S3Client({
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
    region: process.env.REGION,
});

// Multer-S3 configuration
const upload = multer({
    storage: multerS3({
        s3,
        bucket: process.env.BUCKET_NAME,
        metadata: (req, file, cb) => {
            cb(null, { fieldName: file.fieldname });
        },
        key: (req, file, cb) => {
            cb(null, `blogs/${Date.now()}-${file.originalname}`);
        },
    }),
    limits: {
        fileSize: 10 * 1024 * 1024, // Set max file size to 10MB
        fieldSize: 25 * 1024 * 1024, // Set max field size to 25MB
    },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
    },
});




router.get("/blogs", getBlogs);
router.get("/blogs/all", GetAllBlogs);
router.get('/blogs/:id', getBlogById);
router.post(
    "/blogs", upload.single('headerImage'),createBlog);
router.put(
    "/blogs/:id",upload.single('headerImage'),updateBlog);
router.delete("/blogs/:id", deleteBlog);
router.patch('/blogs/:id/publish', togglePublish);
router.get('/blog/:slug', getBlogBySlug);
router.post('/publish-scheduled', publishScheduledPosts);

module.exports = router;
