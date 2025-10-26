const { isValidUUID } = require("./helpers");
const { ValidationError } = require("./errors");

const validateId = (id) => {
  if (!id) {
    throw new ValidationError("blog Id is missing");
  }

  if (!isValidUUID(id)) {
    throw new ValidationError("Invalid ID format");
  }
};

const validateBlogData = (data) => {
  if (!data.title || data.title.trim().length === 0) {
    throw new ValidationError("Title is required");
  }

  if (!data.content || data.content.trim().length === 0) {
    throw new ValidationError("Content is required");
  }

  if (data.title.length > 200) {
    throw new ValidationError("Title must be less than 200 characters");
  }

  if (data.content.length > 50000) {
    throw new ValidationError("Content must be less than 50,000 characters");
  }

  if (!data.author || data.author.trim().length === 0) {
    throw new ValidationError("Author is required");
  }

  if (
    data.status &&
    !["draft", "published", "archived"].includes(data.status)
  ) {
    throw new ValidationError("Status must be draft, published, or archived");
  }

  if (data.tags && (!Array.isArray(data.tags) || data.tags.length > 10)) {
    throw new ValidationError("Tags must be an array with maximum 10 items");
  }
};

const validateFile = (file, config) => {
  if (!config.allowedTypes.includes(file.mimetype)) {
    throw new ValidationError(
      `File type ${
        file.mimetype
      } not allowed. Allowed types: ${config.allowedTypes.join(", ")}`
    );
  }

  if (file.size > config.maxFileSize) {
    throw new ValidationError(
      `File size ${file.size} exceeds maximum allowed size of ${config.maxFileSize} bytes`
    );
  }
};

const validatePagination = (page, limit) => {
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);

  if (isNaN(pageNum) || pageNum < 1) {
    throw new ValidationError("Page must be a positive integer");
  }

  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    throw new ValidationError("Limit must be between 1 and 100");
  }

  return { page: pageNum, limit: limitNum };
};

module.exports = {
  validateId,
  validateBlogData,
  validateFile,
  validatePagination,
};
