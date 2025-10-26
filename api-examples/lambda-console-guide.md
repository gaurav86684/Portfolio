# AWS Lambda Console Testing Guide for Blog API

## 🚀 **Quick Start**

1. **Open AWS Lambda Console**
2. **Navigate to your Lambda function**
3. **Go to the "Test" tab**
4. **Create new test events using the payloads below**

---

## 📋 **Test Event Payloads**

### 1. **Health Check Test**
**Event Name:** `health-check-test`

**Copy this payload:**
```json
{
  "httpMethod": "GET",
  "path": "/api/v1/blogs/health",
  "headers": {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AWS Lambda Console"
  },
  "multiValueHeaders": {},
  "queryStringParameters": null,
  "multiValueQueryStringParameters": null,
  "pathParameters": null,
  "stageVariables": null,
  "requestContext": {
    "resourceId": "abc123",
    "resourcePath": "/api/v1/blogs/health",
    "httpMethod": "GET",
    "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
    "protocol": "HTTP/1.1",
    "stage": "test",
    "requestTimeEpoch": 1729944841000,
    "requestTime": "26/Oct/2025:11:00:41 +0000",
    "identity": {
      "sourceIp": "127.0.0.1"
    }
  },
  "body": null,
  "isBase64Encoded": false
}
```

**Expected Response:**
```json
{
  "statusCode": 200,
  "headers": {
    "Content-Type": "application/json"
  },
  "body": "{\"success\":true,\"data\":{\"status\":\"healthy\",\"timestamp\":\"2025-10-26T11:00:00.000Z\",\"uptime\":3600,\"database\":\"connected\",\"storage\":\"connected\"},\"message\":\"Health check successful\"}"
}
```

---

### 2. **Create Blog (Simple - No File)**
**Event Name:** `create-blog-simple`

**Copy this payload:**
```json
{
  "httpMethod": "POST",
  "path": "/api/v1/blogs/create-blog",
  "headers": {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AWS Lambda Console"
  },
  "multiValueHeaders": {},
  "queryStringParameters": null,
  "multiValueQueryStringParameters": null,
  "pathParameters": null,
  "stageVariables": null,
  "requestContext": {
    "resourceId": "abc123",
    "resourcePath": "/api/v1/blogs/create-blog",
    "httpMethod": "POST",
    "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
    "protocol": "HTTP/1.1",
    "stage": "test",
    "requestTimeEpoch": 1729944841000,
    "requestTime": "26/Oct/2025:11:00:41 +0000",
    "identity": {
      "sourceIp": "127.0.0.1"
    }
  },
  "body": "{\"title\":\"Jio Fiber Bill Analysis - August 2025\",\"content\":\"This comprehensive blog post analyzes the Jio Fiber bill for August 2025. The bill shows a total payable amount of ₹1,414.82, which includes connectivity services (₹1,085.60) and platform services (₹329.22). The plan is Postpaid_1199_3M with unlimited data at 100 Mbps, unlimited voice calls, and subscription to 17 premium OTT apps including Netflix, Amazon Prime, Disney+ Hotstar, and more. The data usage for August was 361.619 GB, all within the unlimited plan limits. Payment was made via UPI on 09-AUG-2025. The bill also includes detailed usage statistics, plan benefits, and payment history.\",\"author\":\"Gaurav Tiwari\",\"status\":\"published\",\"tags\":[\"jio\",\"fiber\",\"bill-analysis\",\"telecom\",\"august-2025\"]}",
  "isBase64Encoded": false
}
```

**Expected Response:**
```json
{
  "statusCode": 201,
  "headers": {
    "Content-Type": "application/json"
  },
  "body": "{\"success\":true,\"data\":{\"id\":\"550e8400-e29b-41d4-a716-446655440000\",\"title\":\"Jio Fiber Bill Analysis - August 2025\",\"author\":\"Gaurav Tiwari\",\"content\":\"This comprehensive blog post analyzes...\",\"status\":\"published\",\"tags\":[\"jio\",\"fiber\",\"bill-analysis\",\"telecom\",\"august-2025\"],\"createdAt\":\"2025-10-26T11:00:00.000Z\",\"updatedAt\":\"2025-10-26T11:00:00.000Z\"},\"message\":\"Blog created successfully\"}"
}
```

---

### 3. **Get All Blogs**
**Event Name:** `get-all-blogs`

**Copy this payload:**
```json
{
  "httpMethod": "GET",
  "path": "/api/v1/blogs/get-all-blogs",
  "headers": {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AWS Lambda Console"
  },
  "multiValueHeaders": {},
  "queryStringParameters": {
    "page": "1",
    "limit": "10",
    "status": "published"
  },
  "multiValueQueryStringParameters": {
    "page": ["1"],
    "limit": ["10"],
    "status": ["published"]
  },
  "pathParameters": null,
  "stageVariables": null,
  "requestContext": {
    "resourceId": "abc123",
    "resourcePath": "/api/v1/blogs/get-all-blogs",
    "httpMethod": "GET",
    "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
    "protocol": "HTTP/1.1",
    "stage": "test",
    "requestTimeEpoch": 1729944841000,
    "requestTime": "26/Oct/2025:11:00:41 +0000",
    "identity": {
      "sourceIp": "127.0.0.1"
    }
  },
  "body": null,
  "isBase64Encoded": false
}
```

---

### 4. **Get Blog by ID**
**Event Name:** `get-blog-by-id`

**Copy this payload:**
```json
{
  "httpMethod": "GET",
  "path": "/api/v1/blogs/get-blog/550e8400-e29b-41d4-a716-446655440000",
  "headers": {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AWS Lambda Console"
  },
  "multiValueHeaders": {},
  "queryStringParameters": null,
  "multiValueQueryStringParameters": null,
  "pathParameters": {
    "id": "550e8400-e29b-41d4-a716-446655440000"
  },
  "stageVariables": null,
  "requestContext": {
    "resourceId": "abc123",
    "resourcePath": "/api/v1/blogs/get-blog/{id}",
    "httpMethod": "GET",
    "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
    "protocol": "HTTP/1.1",
    "stage": "test",
    "requestTimeEpoch": 1729944841000,
    "requestTime": "26/Oct/2025:11:00:41 +0000",
    "identity": {
      "sourceIp": "127.0.0.1"
    }
  },
  "body": null,
  "isBase64Encoded": false
}
```

---

### 5. **Validation Error Test - Missing Title**
**Event Name:** `validation-error-missing-title`

**Copy this payload:**
```json
{
  "httpMethod": "POST",
  "path": "/api/v1/blogs/create-blog",
  "headers": {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AWS Lambda Console"
  },
  "multiValueHeaders": {},
  "queryStringParameters": null,
  "multiValueQueryStringParameters": null,
  "pathParameters": null,
  "stageVariables": null,
  "requestContext": {
    "resourceId": "abc123",
    "resourcePath": "/api/v1/blogs/create-blog",
    "httpMethod": "POST",
    "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
    "protocol": "HTTP/1.1",
    "stage": "test",
    "requestTimeEpoch": 1729944841000,
    "requestTime": "26/Oct/2025:11:00:41 +0000",
    "identity": {
      "sourceIp": "127.0.0.1"
    }
  },
  "body": "{\"content\":\"This blog post is missing a title and should trigger a validation error.\",\"author\":\"Test Author\",\"status\":\"draft\"}",
  "isBase64Encoded": false
}
```

**Expected Response:**
```json
{
  "statusCode": 400,
  "headers": {
    "Content-Type": "application/json"
  },
  "body": "{\"success\":false,\"error\":{\"statusCode\":400,\"message\":\"Title is required\"}}"
}
```

---

### 6. **Create Blog with File Upload (Multipart)**
**Event Name:** `create-blog-with-file`

**⚠️ Note:** File upload testing in Lambda console is complex due to multipart/form-data encoding. For file upload testing, use the following approaches:

**Option A: Use API Gateway Test Console**
- Go to API Gateway Console
- Find your API
- Use the TEST feature with proper multipart data

**Option B: Use Postman or cURL**
- Use the cURL examples provided in the documentation
- Import the Postman collection

**Option C: Simplified Lambda Test (JSON Body)**
For Lambda console testing, you can simulate file upload with this payload:
```json
{
  "httpMethod": "POST",
  "path": "/api/v1/blogs/create-blog",
  "headers": {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "AWS Lambda Console"
  },
  "multiValueHeaders": {},
  "queryStringParameters": null,
  "multiValueQueryStringParameters": null,
  "pathParameters": null,
  "stageVariables": null,
  "requestContext": {
    "resourceId": "abc123",
    "resourcePath": "/api/v1/blogs/create-blog",
    "httpMethod": "POST",
    "requestId": "c6af9ac6-7b61-11e6-9a41-93e8deadbeef",
    "protocol": "HTTP/1.1",
    "stage": "test",
    "requestTimeEpoch": 1729944841000,
    "requestTime": "26/Oct/2025:11:00:41 +0000",
    "identity": {
      "sourceIp": "127.0.0.1"
    }
  },
  "body": "{\"title\":\"Jio Fiber Bill Analysis with Attachment\",\"content\":\"This blog post includes the original Jio Fiber bill as an attachment. The bill contains detailed information about the August 2025 billing cycle.\",\"author\":\"Gaurav Tiwari\",\"status\":\"published\",\"tags\":[\"jio\",\"fiber\",\"bill\",\"attachment\"]}",
  "isBase64Encoded": false
}
```

---

## 🧪 **Testing Workflow**

### **Step 1: Basic Functionality**
1. Run `health-check-test` ✅
2. Run `create-blog-simple` ✅
3. Run `get-all-blogs` ✅

### **Step 2: Advanced Features**
1. Run `get-blog-by-id` (use ID from create response) ✅
2. Test pagination with different parameters ✅
3. Test status filtering ✅

### **Step 3: Error Handling**
1. Run `validation-error-missing-title` ✅
2. Test invalid status values ✅
3. Test invalid pagination parameters ✅

### **Step 4: File Upload (External Tools)**
1. Use Postman with multipart/form-data ✅
2. Use cURL with the PDF file ✅
3. Test file validation (size, type) ✅

---

## 🔧 **Lambda Response Format**

All Lambda responses follow this structure:
```json
{
  "statusCode": 200,
  "headers": {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  },
  "body": "{\"success\":true,\"data\":{...},\"message\":\"Success message\"}"
}
```

---

## 🚨 **Common Issues & Solutions**

### **Issue 1: Lambda Timeout**
- **Solution**: Increase Lambda timeout to 30 seconds
- **Reason**: DynamoDB/S3 operations may take time

### **Issue 2: Environment Variables Missing**
- **Solution**: Set these environment variables:
  - `AWS_REGION=ap-south-1`
  - `BLOGS_TABLE=blog-table`
  - `ATTACHMENTS_BUCKET=blog-attachments`

### **Issue 3: IAM Permissions**
- **Solution**: Ensure Lambda has permissions for:
  - DynamoDB: `GetItem`, `PutItem`, `Scan`, `Query`
  - S3: `GetObject`, `PutObject`, `DeleteObject`

### **Issue 4: File Upload in Lambda Console**
- **Solution**: Use API Gateway Test or external tools
- **Reason**: Lambda console doesn't handle multipart data well

---

## 📊 **Performance Expectations**

| Endpoint | Expected Duration | Memory Usage |
|----------|------------------|--------------|
| Health Check | < 100ms | < 50MB |
| Create Blog (Simple) | < 500ms | < 100MB |
| Create Blog (with File) | < 2000ms | < 150MB |
| Get All Blogs | < 300ms | < 75MB |
| Get Blog by ID | < 200ms | < 50MB |

---

## 🔐 **Security Testing**

### **Test Cases:**
1. **SQL Injection**: Try malicious content in title/content
2. **XSS Prevention**: Test script tags in content
3. **File Upload Security**: Test malicious file types
4. **Rate Limiting**: Multiple rapid requests
5. **Input Validation**: Oversized payloads

---

## 📝 **Notes for Production**

1. **Monitoring**: Set up CloudWatch alarms for errors
2. **Logging**: Enable detailed logging for debugging
3. **Caching**: Consider adding Redis/ElastiCache
4. **CDN**: Use CloudFront for file downloads
5. **Backup**: Regular DynamoDB backups
6. **Scaling**: Auto-scaling for DynamoDB tables

---

## 🎯 **Success Criteria**

✅ All health checks pass  
✅ Blog creation works (with/without files)  
✅ Blog retrieval works (all methods)  
✅ Validation errors are properly handled  
✅ File uploads work correctly  
✅ Response times are acceptable  
✅ Error responses are informative  

**Your Blog API is ready for production! 🚀**
