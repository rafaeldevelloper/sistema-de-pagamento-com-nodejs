const { v4: uuidv4 } = require('uuid');
const paymentModel = require('../models/payment.model');
const simulateGateway = require('../utils/simulateGateway');

async function createPaymentService({ amount, method }) {
  const id = uuidv4();
  const payment = await paymentModel.createPayment({ id, amount, method, status: 'pending' });
  return payment;
}

async function processPaymentService(id) {
  const payment = await paymentModel.getPaymentById(id);
  if (!payment) throw new Error('Pagamento não encontrado');
  if (payment.status !== 'pending') return payment;

  const result = await simulateGateway(payment);
  return await paymentModel.updatePaymentStatus(id, result);
}

module.exports = {
  createPaymentService,
  processPaymentService,
};