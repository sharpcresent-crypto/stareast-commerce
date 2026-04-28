const supertest = require('supertest');
const { expect } = require('chai');

const api = supertest('http://localhost:3000');

describe('GET /health', () => {
  it('should return 200 with status ok and a timestamp', async () => {
    const res = await api.get('/health');

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('status', 'ok');
    expect(res.body).to.have.property('timestamp');
  });
});
