const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const dotenv = require("dotenv");
const serverless = require("serverless-http");

// Load environment variables from .env file
dotenv.config();

// Initialize DI container
require("./config/container");

// Initialize Express app
const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json({ 
  limit: '10mb',
  type: ['application/json', 'text/plain'] 
}));
app.use(express.raw({ 
  limit: '10mb', 
  type: 'application/octet-stream' 
}));
app.use(express.urlencoded({ extended: true }));

// Use routes
app.use("/api/v1/blogs", require("./routes/blogRoutes"));
const PORT = process.env.PORT || 3000;


if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports.handler = serverless(app);
