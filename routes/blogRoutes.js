const express = require('express');
const container = require('../config/container');

const router = express.Router();

// Get controller instance from DI container
const blogController = container.resolve('blogController');

// Define routes with proper method binding
router.get('/get-all-blogs', (req, res) => blogController.getAllBlogs(req, res));
router.get('/get-blog/:id', (req, res) => blogController.getBlogById(req, res));
router.post('/create-blog', (req, res) => blogController.createBlog(req, res));
router.delete('/delete-blog/:id', (req, res) => blogController.deleteBlog(req, res));
router.get('/refresh-attachment/:blogId', (req, res) => blogController.refreshAttachmentUrl(req, res));
router.get('/get-blogs-by-status/:status', (req, res) => blogController.getBlogsByStatus(req, res));
router.get('/health', (req, res) => blogController.healthCheck(req, res));

module.exports = router;
