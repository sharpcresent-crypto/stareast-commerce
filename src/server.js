const express = require("express");
const path = require("path");
const fs = require("fs");
const YAML = require("yaml");
const swaggerUi = require("swagger-ui-express");

const authRoutes = require("./routes/auth.routes");
const checkoutRoutes = require("./routes/checkout.routes");
const healthRoutes = require("./routes/health.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const swaggerDoc = YAML.parse(
  fs.readFileSync(path.join(__dirname, "../swagger.yaml"), "utf8")
);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.use("/auth", authRoutes);
app.use("/checkout", checkoutRoutes);
app.use("/health", healthRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/docs`);
});

module.exports = app;
