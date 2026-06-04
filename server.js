const express = require("express");
const cors = require("cors");
require("dotenv").config();

const routes = require("./routes/index");

const app = express();
const PORT = process.env.PORT || 3333;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    message: "Shop API ishlamoqda!",
    endpoints: {
      auth: "/api/auth/register | /api/auth/login | /api/auth/me",
      products: "/api/products",
      categories: "/api/categories",
      cart: "/api/cart",
      liked: "/api/liked",
    },
  });
});

app.use((req, res) => {
  res
    .status(404)
    .json({ message: `Route topilmadi: ${req.method} ${req.path}` });
});

app.use((err, req, res, next) => {
  console.error("Server xatosi:", err.stack);
  res.status(500).json({ message: "Ichki server xatosi." });
});

app.listen(PORT, () => {
  console.log(`Server ishlamoqda: http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api`);
});
