const express = require('express');
const router = express.Router();
const controller = require('../controllers/payments.controller');

router.post('/', controller.createPayment);
router.post('/:id/pay', controller.processPayment);

module.exports = router;