const {
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  S3Client,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

class S3Repository {
  /**
   * @param {Object} dependencies
   * @param {S3Client} dependencies.s3Client
   */
  constructor({ s3Client }) {
    /** @type {S3Client} */
    this.s3Client = s3Client;
  }

  async uploadFile(bucketName, fileKey, fileContent) {
    const params = {
      Bucket: bucketName,
      Key: fileKey,
      Body: fileContent,
      Metadata: {
        originalName: fileKey,
        uploadedAt: new Date().toISOString(),
      },
    };

    try {
      const command = new PutObjectCommand(params);
      const result = await this.s3Client.send(command);
      return result;
    } catch (error) {
      console.error("Error uploading file to S3:", error);
      throw error;
    }
  }

  async deleteFile(bucketName, fileKey) {
    const params = {
      Bucket: bucketName,
      Key: fileKey,
    };

    try {
      const command = new DeleteObjectCommand(params);
      const result = await this.s3Client.send(command);
      return result;
    } catch (error) {
      console.error("Error deleting file from S3:", error);
      throw error;
    }
  }

  async generatePreSignedURL(bucket, key, expiryTime = 36000) {
    const params = {
      Bucket: bucket,
      Key: key,
    };

    try {
      const command = new GetObjectCommand(params);
      const url = await getSignedUrl(this.s3Client, command, {
        expiresIn: expiryTime,
      });
      return url;
    } catch (error) {
      console.error("Error generating pre-signed URL:", error);
      throw error;
    }
  }

  async exists(bucketName, key) {
    try {
      await this.getObjectMetadata(bucketName, key);
      return true;
    } catch (error) {
      if (error.name === "NotFound") {
        return false;
      }
      throw error;
    }
  }

  async listObjects(bucketName, prefix = "", maxKeys = 1000) {
    const params = {
      Bucket: bucketName, // Bucket name from service layer
      Prefix: prefix,
      MaxKeys: maxKeys,
    };

    const result = await this.s3Client.send(new ListObjectsV2Command(params));
    return {
      objects: result.Contents || [],
      isTruncated: result.IsTruncated,
      nextContinuationToken: result.NextContinuationToken,
    };
  }

  async getObjectMetadata(bucketName, key) {
    const params = {
      Bucket: bucketName, // Bucket name from service layer
      Key: key,
    };

    const result = await this.s3Client.send(new HeadObjectCommand(params));
    return {
      contentType: result.ContentType,
      contentLength: result.ContentLength,
      lastModified: result.LastModified,
      metadata: result.Metadata,
    };
  }
}

module.exports = S3Repository;
