const products = [
  { id: 1, name: "Laptop", price: 999.99 },
  { id: 2, name: "Wireless Mouse", price: 29.99 },
  { id: 3, name: "Mechanical Keyboard", price: 79.99 },
];

function findById(id) {
  return products.find((p) => p.id === id) || null;
}

function findAll() {
  return products;
}

module.exports = { findById, findAll };
