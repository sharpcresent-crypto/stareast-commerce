const { Router } = require("express");
const { authenticate } = require("../middleware/auth.middleware");
const CheckoutController = require("../controllers/checkout.controller");

const router = Router();

router.post("/", authenticate, CheckoutController.checkout);

module.exports = router;
