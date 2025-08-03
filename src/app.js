const express = require('express');
const app = express();
const paymentsRoutes = require('./routes/payments.routes');
const errorHandler = require('./middlewares/error.middleware');

app.use(express.json());
app.use('/api/payments', paymentsRoutes);
app.use(errorHandler);

module.exports = app;