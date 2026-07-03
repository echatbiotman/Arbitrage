require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const loggerMiddleware = require('./middlewares/logger.middleware');
const errorMiddleware = require('./middlewares/error.middleware');

const arbitreRoutes = require('./routes/arbitre.routes');
const matchRoutes = require('./routes/match.routes');
const affectationRoutes = require('./routes/affectation.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use('/api/arbitres', arbitreRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/affectations', affectationRoutes);

// Error Handling Middleware (must be last)
app.use(errorMiddleware);

// Database connection & Server Start
sequelize.sync({ alter: true }) // Using alter to adjust schema if needed
  .then(() => {
    console.log('Database synchronized');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to sync database: ', err);
  });
