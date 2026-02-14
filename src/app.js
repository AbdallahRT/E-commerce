const express = require('express');
const app = express();
const authRoutes = require('./routes/auth.route.js');
const cartRoutes = require('./routes/cart.route.js');
const productRoutes = require('./routes/product.route.js');
const orderRoutes = require('./routes/order.route.js');
const userRoutes = require('./routes/user.route.js'); 
const status = require('./constants/httpStatus.js');
app.use(express.json());

// Route handlers
app.use('/auth', authRoutes);
app.use('/cart', cartRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);
app.use('/users', userRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ status: 404, message: 'Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
      status: err.statusText || status.Error,
      message: err.message || "Internal Server Error",
      code: err.statusCode || 500
    });
});



module.exports = app;