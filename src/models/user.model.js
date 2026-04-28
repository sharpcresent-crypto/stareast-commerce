const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    name: "Alice Smith",
    email: "alice@example.com",
    password: bcrypt.hashSync("password123", 10),
  },
  {
    id: 2,
    name: "Bob Jones",
    email: "bob@example.com",
    password: bcrypt.hashSync("password123", 10),
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@example.com",
    password: bcrypt.hashSync("password123", 10),
  },
];

let nextId = 4;

function findByEmail(email) {
  return users.find((u) => u.email === email) || null;
}

function findById(id) {
  return users.find((u) => u.id === id) || null;
}

function create({ name, email, password }) {
  const user = { id: nextId++, name, email, password };
  users.push(user);
  return user;
}

module.exports = { findByEmail, findById, create };
