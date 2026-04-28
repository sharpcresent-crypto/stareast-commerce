const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");

const JWT_SECRET = process.env.JWT_SECRET || "stareast-secret-key";
const JWT_EXPIRES_IN = "8h";

function login(email, password) {
  const user = UserModel.findByEmail(email);
  if (!user) {
    throw { status: 401, message: "Invalid credentials" };
  }

  const match = bcrypt.compareSync(password, user.password);
  if (!match) {
    throw { status: 401, message: "Invalid credentials" };
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

function register(name, email, password) {
  if (UserModel.findByEmail(email)) {
    throw { status: 409, message: "Email already registered" };
  }

  const hashed = bcrypt.hashSync(password, 10);
  const user = UserModel.create({ name, email, password: hashed });

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { login, register, verifyToken };
