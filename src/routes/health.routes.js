const { Router } = require("express");
const HealthController = require("../controllers/health.controller");

const router = Router();

router.get("/", HealthController.healthcheck);

module.exports = router;
