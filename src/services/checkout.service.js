const ProductModel = require("../models/product.model");

const PAYMENT_METHODS = ["cash", "credit_card"];
const CASH_DISCOUNT = 0.1;

function checkout(userId, items, paymentMethod) {
  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    throw {
      status: 400,
      message: `Invalid payment method. Accepted: ${PAYMENT_METHODS.join(", ")}`,
    };
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw { status: 400, message: "Order must contain at least one item" };
  }

  const orderItems = items.map(({ productId, quantity }) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw { status: 400, message: `Invalid quantity for product ${productId}` };
    }

    const product = ProductModel.findById(productId);
    if (!product) {
      throw { status: 404, message: `Product ${productId} not found` };
    }

    return {
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      subtotal: parseFloat((product.price * quantity).toFixed(2)),
    };
  });

  const subtotal = parseFloat(
    orderItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
  );

  const discountRate = paymentMethod === "cash" ? CASH_DISCOUNT : 0;
  const discount = parseFloat((subtotal * discountRate).toFixed(2));
  const total = parseFloat((subtotal - discount).toFixed(2));

  return {
    userId,
    items: orderItems,
    paymentMethod,
    subtotal,
    discount,
    total,
  };
}

module.exports = { checkout };
