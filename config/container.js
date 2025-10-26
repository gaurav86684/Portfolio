const { createContainer, asClass, asFunction, asValue, Lifetime } = require('awilix');
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { S3Client } = require("@aws-sdk/client-s3");

// Import classes
const DynamoDBRepository = require('../repositories/DynamoDBRepository');
const S3Repository = require('../repositories/S3Repository');
const BlogService = require('../service/blogService');
const BlogController = require('../controllers/blogController');

// Create container
const container = createContainer();

// Register AWS clients as singletons
container.register({
  // AWS Clients
  dynamodbClient: asFunction(() => {
    const REGION = process.env.AWS_REGION || "ap-south-1";
    return new DynamoDBClient({
      region: REGION,
      ...(process.env.DYNAMODB_ENDPOINT && {
        endpoint: process.env.DYNAMODB_ENDPOINT,
      }),
    });
  }).singleton(),

  s3Client: asFunction(() => {
    const REGION = process.env.AWS_REGION || "ap-south-1";
    return new S3Client({ region: REGION });
  }).singleton(),

  // Repositories
  dynamoDBRepository: asClass(DynamoDBRepository).singleton(),
  s3Repository: asClass(S3Repository).singleton(),

  // Services
  blogService: asClass(BlogService).singleton(),

  // Controllers
  blogController: asClass(BlogController).scoped()
});

module.exports = container;
