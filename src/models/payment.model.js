const db = require('../database/databaseConnection');

async function createPayment({ id, amount, method, status }) {
  const query = 'INSERT INTO payments (id, amount, method, status) VALUES ($1, $2, $3, $4) RETURNING *';
  const values = [id, amount, method, status];
  const result = await db.query(query, values);
  return result.rows[0];
}

async function getPaymentById(id) {
  const result = await db.query('SELECT * FROM payments WHERE id = $1', [id]);
  return result.rows[0];
}

async function updatePaymentStatus(id, status) {
  const result = await db.query('UPDATE payments SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
  return result.rows[0];
}

module.exports = {
  createPayment,
  getPaymentById,
  updatePaymentStatus,
};