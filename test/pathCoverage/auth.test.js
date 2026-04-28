const supertest = require('supertest');
const { expect } = require('chai');

const api = supertest('http://localhost:3000');

describe('POST /auth/register', () => {
  it('should register a new user and return a JWT token', async () => {
    const email = `john+${Date.now()}@example.com`;
    const res = await api
      .post('/auth/register')
      .send({ name: 'John Doe', email, password: 'mypassword' });

    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('token');
    expect(res.body).to.have.property('user');
    expect(res.body.user).to.include({ name: 'John Doe', email });
  });
});

describe('POST /auth/login', () => {
  it('should login with valid credentials and return a JWT token', async () => {
    const res = await api
      .post('/auth/login')
      .send({ email: 'alice@example.com', password: 'password123' });

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('token');
    expect(res.body).to.have.property('user');
    expect(res.body.user).to.include({ id: 1, name: 'Alice Smith', email: 'alice@example.com' });
  });
});
