const BlogModel = {
  id: {
    type: 'string',
    required: true,
    unique: true,
    description: 'Unique identifier for the blog post',
    example: 'blog-uuti-123'
  },
  title: {
    type: 'string',
    required: true,
    maxLength: 200,
    description: 'Title of the blog post',
    example: 'My First Blog'  
  },
  content: {
    type: 'string',
    required: false,
    maxLength: 100000,
    description: 'Content of the blog post',
    example: 'This is the content of my first blog post.'
  },
  author: {
    type: 'string',
    required: true,
    maxLength: 100,
    description: 'Author of the blog post',
    example: 'John Doe'
  },
  createdAt: {
    type: 'string',
    format: 'date-time',
    required: true,
    description: 'Date and time when the blog post was created',
    example: '2023-04-20T19:00:00.000Z'
  },
  updatedAt: {
    type: 'string',
    format: 'date-time',
    required: true,
    description: 'Date and time when the blog post was last updated',
    example: '2023-04-20T19:30:00.000Z'
  },
  status: {
    type: 'string',
    enum: ['draft', 'published', 'archived'],
    required: true,
    description: 'Status of the blog post',
    example: 'published'
  },
  tags: {
    type: 'array',
    items: {
      type: 'string',
      maxLength: 50
    },
    required: false,
    description: 'Tags associated with the blog post',
    example: ['technology', 'programming', 'javascript']
  },
  metaData: {
    type: 'object',
    properties: {
      likes: {
        type: 'integer',
        minimum: 0,
        description: 'Number of likes for the blog post',
        example: 100
      },
      comments: {
        type: 'integer',
        minimum: 0,
        description: 'Number of comments for the blog post',
        example: 50
      }, 
      readCount: {
        type: 'integer',
        minimum: 0,
        description: 'Number of times the blog post has been read',
        example: 1000
      }
    },
    required: false,
    description: 'Metadata associated with the blog post'
  },
  attachment: {
    type: 'object',
    properties: {
       fileName: {
        type: 'string',
        required: false,
        description: 'Name of the attached file',
        example: 'my-image.jpg'
      },
      fileType: {
        type: 'string',
        enum: ['image', 'video', 'audio', 'document'],
        required: false,
        description: 'Type of the attached file',
        example: 'image'
      },
      fileSize: {
        type: 'integer',
        minimum: 0,
        required: false,
        description: 'Size of the attached file in bytes',
        example: 1024
      },
      s3Key: {
        type: 'string',
        required: false,
        description: 'S3 key for the attached file',
        example: 'uploads/my-image.jpg'
      },
      downloadableUrl: {
        type: 'string',
        format: 'uri',
        required: false,
        description: 'Downloadable URL for the attached file',
        example: 'https://s3.amazonaws.com/my-bucket/uploads/my-image.jpg'
      },
      urlExpiresAt: {
          type: 'string',
          format: 'date-time',
          description: 'URL expiration timestamp'
      },
      urlGeneratedAt: {
          type: 'string',
          format: 'date-time',
          description: 'URL generation timestamp'
      }
    }
  }
}


const ExampleBlog = {
  id: 'blog-123',
  title: 'My First Blog',
  content: 'This is the content of my first blog post.',
  author: 'John Doe',
  createdAt: '2023-04-20T19:00:00.000Z',
  updatedAt: '2023-04-20T19:30:00.000Z',
  status: 'published',
  tags: ['technology', 'programming', 'javascript'],
  metaData: {
    likes: 100,
    comments: 50,
    readCount: 1000
  },
  attachment: {
    fileName: 'my-image.jpg',
    fileType: 'image',
    fileSize: 1024,
    s3Key: 'uploads/my-image.jpg',
    downloadableUrl: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
    urlExpiresAt: '2023-04-20T19:30:00.000Z',
    urlGeneratedAt: '2023-04-20T19:00:00.000Z'
  }
};


module.exports = {
  BlogModel, 
  ExampleBlog
}