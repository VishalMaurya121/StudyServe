const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const testingRoutes = require("./routes/testingRoutes");
const userRoutes = require("./routes/userRoutes");
const batchRoutes = require("./routes/batchRoutes");
const videoRoutes = require("./routes/videoRoutes");
const contactRoutes = require("./routes/contactRoutes");

require("dotenv").config();

// Connect to database
connectDB();

const app = express();
const port_no = process.env.PORT_NO || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Routes
app.use("/api/v1", testingRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/courses", batchRoutes);
app.use("/api/v1/videos", videoRoutes);
app.use("/api/v1", contactRoutes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is running!" });
});

// Middleware for errors
app.use(notFound);
app.use(errorHandler);

app.listen(port_no, () => {
  console.log(`Server is running on port ${port_no}...`);
});
