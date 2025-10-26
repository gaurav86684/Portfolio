const { blogModel } = require("../models/blogModel");
const { generateId } = require("../utils/helpers");
const DynamoDBRepository = require("../repositories/DynamoDBRepository");
const S3Repository = require("../repositories/S3Repository");

class BlogService {
  /**
   * @param {Object} dependencies
   * @param {DynamoDBRepository} dependencies.dynamoDBRepository
   * @param {S3Repository} dependencies.s3Repository
   */
  constructor({ dynamoDBRepository, s3Repository }) {
    /** @type {DynamoDBRepository} */
    this.dynamoDbRepository = dynamoDBRepository;
    /** @type {S3Repository} */
    this.s3Repository = s3Repository;
  }

  async getAllBlogs(filters) {
    const config = this.createDynamoDBConfig({
      operation: 'scan',
      limit: filters.pagination?.limit,
      startKey: filters.pagination?.startKey
    });
    console.log("dynamo db config {}", config);
    const results = await this.dynamoDbRepository.scan(config, filters);
    console.log("results ", results);

    if (results.items && results.items.length > 0) {
      const s3Config = this.createS3Config('list');

      for (const blog of results.items) {
        const downloadUrl = await this.s3Repository.generatePreSignedURL(s3Config.bucketName, blog.attachment.s3Key, s3Config.urlExpiryHours * 3600);
        blog.attachment.downloadUrl = downloadUrl;
      }
    }

    return results.items;
  }

  async getBlogById(blogId) {
    const config = this.createDynamoDBConfig({
      operation: 'get',
      id: blogId
    });
    
    console.log("dynamo db config {}", config);
    const blog = await this.dynamoDbRepository.getItem(config, blogId);
    console.log("dynamo db blog {}", blog);
    if (blog) {
      const s3Config = this.createS3Config('detail');
      console.log("s3Config  config {}", s3Config);
      const downloadUrl = await this.s3Repository.generatePreSignedURL(s3Config.bucketName, blog.attachment.s3Key, s3Config.urlExpiryHours * 3600);
      console.log("downloadUrl  config {}", downloadUrl);
      blog.attachment.downloadUrl = downloadUrl;
    }
    return blog;
  }

  async createBlog(blogData, file = {}) {
    const blogId = generateId();
    const blog = {
      id: blogId,
      title: blogData.title.trim(),
      author: blogData.author,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: blogData.status || 'published',
      tags: blogData.tags || [],
      attachment: {
        fileName: file.originalname.trim(),
        fileType: file.mimetype,
        fileSize: file.size,
        s3Key: `${this.createS3Config('create').keyPrefix}${blogId}`
      }
    }
    if (file) {
      const s3Config = this.createS3Config('create');
      const fileKey = `${s3Config.keyPrefix}${blogId}`;
      const uploadResult = await this.s3Repository.uploadFile(s3Config.bucketName, fileKey, Buffer.from(file.buffer, 'base64'));
    }
    const config = this.createDynamoDBConfig({
      operation: 'put',
      id: blogId
    });
    const result = await this.dynamoDbRepository.putItem(config, blog);
    console.log("result ", result);
    return result;
  }

  async deleteBlog(blogId) { }

  async refreshAttachmentUrl(blogId) { }

  createDynamoDBConfig(options = {}) {
    return {
      tableName: process.env.BLOGS_TABLE || 'blog-table',
      primaryKey: 'id',
      ...options
    };
  };

  createS3Config(context = 'default') {
    const baseConfig = {
      bucketName: process.env.ATTACHMENTS_BUCKET || 'blog-attachments', // Service layer defines bucket
      keyPrefix: 'blogs/',
      allowedTypes: [
        'application/pdf',
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/gif',
        'image/webp',
        'text/plain',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ],
      maxFileSize: 10 * 1024 * 1024 // 10MB
    };

    // Different expiry times based on context
    switch (context) {
      case 'list':
        return { ...baseConfig, urlExpiryHours: 1 };
      case 'detail':
        return { ...baseConfig, urlExpiryHours: 4 };
      case 'refresh':
        return { ...baseConfig, urlExpiryHours: 2 };
      default:
        return { ...baseConfig, urlExpiryHours: 1 };
    }
  };
}

module.exports = BlogService;
