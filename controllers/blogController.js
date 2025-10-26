const { sendSuccess, sendError } = require("../utils/responseHelper");
const BlogService = require("../service/blogService");
const {
  validateId,
  validateBlogData,
  validatePagination,
} = require("../utils/validation");

/**
 * @typedef {import('../service/blogService')} BlogService
 */

class BlogController {
  /**
   * @param {Object} dependencies
   * @param {BlogService} dependencies.blogService
   */
  constructor({ blogService }) {
    /** @type {BlogService} */
    this.blogService = blogService;
  }

  /**
   * get all blogs
   * @param {*} req
   * @param {*} res
   * @returns
   */
  async getAllBlogs(req, res) {
    try {
      const { page = 1, limit = 100, status } = req.query;
      const pagination = validatePagination(page, limit);

      const filters = {
        ...(status && { status }),
        pagination,
      };
      console.log("filters ", filters);
      const blogList = await this.blogService.getAllBlogs(filters);
      return sendSuccess(res, blogList, "Blog list fetched successfully");
    } catch (error) {
      return sendError(res, error);
    }
  }

  /**
   *  Get blog by id
   * @param {*} req
   * @param {*} res
   * @returns
   */
  async getBlogById(req, res) {
    try {
      const { id } = req.params;
      validateId(id);

      const blog = await this.blogService.getBlogById(id);
      console.log("blog ", blog);
      return sendSuccess(res, blog, "Blog fetched successfully");
    } catch (error) {
      return sendError(res, error);
    }
  }
  async createBlog(req, res) {
    try {
      let blogData = req.body;
      if (Buffer.isBuffer(blogData)) {
        // Parse Buffer to JSON
        const bodyString = blogData.toString('utf8');
        blogData = JSON.parse(bodyString);
      }
      console.log("blogData ", blogData);
      validateBlogData(blogData);

      const blog = await this.blogService.createBlog(blogData, blogData.file);
      return sendSuccess(res, blog, "Blog created successfully");
    } catch (error) {
      return sendError(res, error);
    }
  }

  /**
   * Delete blog by id
   * @param {*} req
   * @param {*} res
   * @returns
   */
  async deleteBlog(req, res) {
    try {
      const { id } = req.params;
      validateId(id);
      await this.blogService.deleteBlog(id);
      return sendSuccess(res, null, "Blog deleted successfully");
    } catch (error) {
      return sendError(res, error);
    }
  }

  /**
   * Get refresh attachment URL
   * @param {*} req
   * @param {*} res
   * @returns
   */

  async refreshAttachmentUrl(req, res) {
    try {
      const { blogId } = req.params;
      validateId(blogId);

      const refreshedURL = await this.blogService.refreshAttachmentUrl(blogId);
      return sendSuccess(
        res,
        refreshedURL,
        "Attachment URL refreshed successfully"
      );
    } catch (error) {
      return sendError(res, error);
    }
  }

  /**
   * Get Blogs by Status
   * @param {*} req
   * @param {*} res
   * @returns
   */
  async getBlogsByStatus(req, res) {
    try {
      const { status } = req.params;
      const { page = 1, limit = 100 } = req.query;

      if (!["draft", "published", "archived"].includes(status)) {
        return sendError(res, {
          statusCode: 400,
          message: "Invalid status. Must be draft, published, or archived",
        });
      }

      const pagination = validatePagination(page, limit);
      const filters = {
        ...(status && { status }),
        pagination,
      };

      const blogList = await this.blogService.getAllBlogs(filters);
      return sendSuccess(res, blogList, "Blog list fetched successfully");
    } catch (error) {
      return sendError(res, error);
    }
  }

  /**
   * Health Check
   */
  async healthCheck(req, res) {
    try {
      const healthStatus = await this.blogService.healthCheck();
      return sendSuccess(res, healthStatus, "Health check successful");
    } catch (error) {
      return sendError(res, error);
    }
  }
}

module.exports = BlogController;
