# Blog API Documentation & Testing Guide

## 🚀 **Base URL**
```
http://localhost:3000/api/v1/blogs
```

## 📋 **Available Endpoints**

### 1. **Create Blog** (POST)
**Endpoint:** `POST /create-blog`

**Description:** Creates a new blog post with optional file attachment

**Content-Type:** `multipart/form-data`

**Request Body:**
```json
{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "author": "Gaurav Tiwari",
  "status": "published",
  "tags": ["technology", "nodejs", "api"]
}
```

**File Upload:** 
- Field name: `file`
- Supported formats: PDF, JPEG, PNG, GIF, WebP, TXT, DOC, DOCX
- Max size: 10MB

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "My First Blog Post",
    "author": "Gaurav Tiwari",
    "content": "This is the content of my blog post...",
    "status": "published",
    "tags": ["technology", "nodejs", "api"],
    "createdAt": "2025-10-26T11:00:00.000Z",
    "updatedAt": "2025-10-26T11:00:00.000Z",
    "attachment": {
      "fileName": "Aug-2025.pdf",
      "fileType": "application/pdf",
      "fileSize": 245760,
      "s3Key": "blogs/550e8400-e29b-41d4-a716-446655440000",
      "downloadUrl": "https://s3.amazonaws.com/blog-attachments/blogs/550e8400-e29b-41d4-a716-446655440000?X-Amz-Algorithm=..."
    }
  },
  "message": "Blog created successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": {
    "statusCode": 400,
    "message": "Title is required"
  }
}
```

---

### 2. **Get All Blogs** (GET)
**Endpoint:** `GET /get-all-blogs`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 100, max: 100)
- `status` (optional): Filter by status (draft, published, archived)

**Example:** `GET /get-all-blogs?page=1&limit=10&status=published`

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "My First Blog Post",
      "author": "Gaurav Tiwari",
      "status": "published",
      "tags": ["technology", "nodejs", "api"],
      "createdAt": "2025-10-26T11:00:00.000Z",
      "attachment": {
        "fileName": "Aug-2025.pdf",
        "downloadUrl": "https://s3.amazonaws.com/..."
      }
    }
  ],
  "message": "Blog list fetched successfully"
}
```

---

### 3. **Get Blog by ID** (GET)
**Endpoint:** `GET /get-blog/:id`

**Path Parameters:**
- `id` (required): Blog UUID

**Example:** `GET /get-blog/550e8400-e29b-41d4-a716-446655440000`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "My First Blog Post",
    "content": "This is the content of my blog post...",
    "author": "Gaurav Tiwari",
    "status": "published",
    "tags": ["technology", "nodejs", "api"],
    "createdAt": "2025-10-26T11:00:00.000Z",
    "updatedAt": "2025-10-26T11:00:00.000Z",
    "attachment": {
      "fileName": "Aug-2025.pdf",
      "fileType": "application/pdf",
      "fileSize": 245760,
      "downloadUrl": "https://s3.amazonaws.com/..."
    }
  },
  "message": "Blog fetched successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "statusCode": 404,
    "message": "Blog not found"
  }
}
```

---

### 4. **Delete Blog** (DELETE)
**Endpoint:** `DELETE /delete-blog/:id`

**Path Parameters:**
- `id` (required): Blog UUID

**Success Response (200):**
```json
{
  "success": true,
  "data": null,
  "message": "Blog deleted successfully"
}
```

---

### 5. **Get Blogs by Status** (GET)
**Endpoint:** `GET /get-blogs-by-status/:status`

**Path Parameters:**
- `status` (required): One of `draft`, `published`, `archived`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 100)

**Example:** `GET /get-blogs-by-status/published?page=1&limit=5`

---

### 6. **Refresh Attachment URL** (GET)
**Endpoint:** `GET /refresh-attachment/:blogId`

**Path Parameters:**
- `blogId` (required): Blog UUID

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "downloadUrl": "https://s3.amazonaws.com/blog-attachments/blogs/550e8400-e29b-41d4-a716-446655440000?X-Amz-Algorithm=..."
  },
  "message": "Attachment URL refreshed successfully"
}
```

---

### 7. **Health Check** (GET)
**Endpoint:** `GET /health`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2025-10-26T11:00:00.000Z",
    "uptime": 3600,
    "database": "connected",
    "storage": "connected"
  },
  "message": "Health check successful"
}
```

---

## 🔧 **Validation Rules**

### Blog Creation Validation:
- **title**: Required, 1-200 characters
- **content**: Required, 1-50,000 characters  
- **author**: Required, non-empty string
- **status**: Optional, one of: `draft`, `published`, `archived` (default: `published`)
- **tags**: Optional, array with max 10 items

### File Upload Validation:
- **Allowed types**: PDF, JPEG, JPG, PNG, GIF, WebP, TXT, DOC, DOCX
- **Max size**: 10MB (10,485,760 bytes)
- **Field name**: `file`

### Pagination Validation:
- **page**: Positive integer (min: 1)
- **limit**: Integer between 1-100

---

## 🚨 **Error Codes**

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## 🧪 **Testing Notes**

1. **File Upload**: Use the PDF file at `/Users/tiwariig/Desktop/Aug-2025.pdf` for testing
2. **UUIDs**: All blog IDs are UUID v4 format
3. **Timestamps**: All dates are in ISO 8601 format (UTC)
4. **S3 URLs**: Pre-signed URLs expire based on context (1-4 hours)
5. **Environment**: Ensure AWS credentials and DynamoDB/S3 are configured

---

## 🔐 **Security Notes**

- File uploads are validated for type and size
- UUIDs prevent enumeration attacks
- Pre-signed URLs have expiration times
- Input validation prevents injection attacks
