const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// Swagger
const { swaggerUi, swaggerSpec } = require("./config/swagger");

// ================= LOAD ENV =================
dotenv.config();

// ================= CONNECT DATABASE =================
connectDB();

// ================= INIT APP =================
const app = express();

// ================= MIDDLEWARE =================
app.use(cors()); // allow frontend & swagger
app.use(express.json()); // parse JSON body

// ================= ROUTES =================
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));

// ================= SWAGGER DOCS =================
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ================= HEALTH CHECK =================
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is running 🚀",
    status: "OK"
  });
});

// ================= SERVER =================
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
