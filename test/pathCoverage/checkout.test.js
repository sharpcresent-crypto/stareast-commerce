const supertest = require('supertest');
const { expect } = require('chai');

const api = supertest('http://localhost:3000');

describe('POST /checkout', () => {
  let token;

  before(async () => {
    const res = await api
      .post('/auth/login')
      .send({ email: 'alice@example.com', password: 'password123' });
    token = res.body.token;
  });

  it('should complete a checkout and return the order summary with totals', async () => {
    const res = await api
      .post('/checkout')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [
          { productId: 1, quantity: 1 },
          { productId: 2, quantity: 2 }
        ],
        paymentMethod: 'cash'
      });

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('userId', 1);
    expect(res.body).to.have.property('items').that.is.an('array').with.lengthOf(2);
    expect(res.body).to.have.property('paymentMethod', 'cash');
    expect(res.body).to.have.property('subtotal', 1059.97);
    expect(res.body).to.have.property('discount', 106.0);
    expect(res.body).to.have.property('total', 953.97);
  });
});
