const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const dotenv = require("dotenv");

dotenv.config();

const { connectDB } = require("./db/config/database");

const app = express();
const PORT = process.env.PORT || 5050;

// ----------------------
// Middleware
// ----------------------
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));

// ----------------------
// Routes
// ----------------------

app.get("/", (req, res) => {
  res.send("Chuks Kitchen API is running");
});

app.get("/api", (req, res) => {
  res.json({ message: "Chuks Kitchen API is running" });
});

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/foods", require("./routes/food.routes"));
app.use("/api/cart", require("./routes/cart.routes"));
app.use("/api/orders", require("./routes/order.routes"));
app.use("/api/users", require("./routes/user.routes"));

// Catch-all route
app.use((req, res) => {
  res.status(404).json({ message: "Route not foundnnn" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// ----------------------
// Start Server
// ----------------------
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
