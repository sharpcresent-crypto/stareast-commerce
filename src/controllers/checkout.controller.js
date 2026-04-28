const CheckoutService = require("../services/checkout.service");

function checkout(req, res) {
  const { items, paymentMethod } = req.body;

  if (!paymentMethod) {
    return res.status(400).json({ error: "paymentMethod is required" });
  }

  try {
    const order = CheckoutService.checkout(req.user.id, items, paymentMethod);
    res.json(order);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { checkout };
