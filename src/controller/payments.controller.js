const service = require('../services/payments.service');

async function createPayment(req, res, next) {
  try {
    const payment = await service.createPaymentService(req.body);
    res.status(201).json(payment);
  } catch (err) {
    next(err);
  }
}

async function processPayment(req, res, next) {
  try {
    const payment = await service.processPaymentService(req.params.id);
    res.json(payment);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createPayment,
  processPayment,
};