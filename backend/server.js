require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { connectDatabase } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

// Root API status endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Management REST API is running',
    endpoints: {
      students: '/api/students',
    },
  });
});

// Student CRUD routes
app.use('/api/students', studentRoutes);

// 404 and centralized error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch {
    console.error(
      'Server startup aborted. Verify that PostgreSQL is running and .env settings are valid.'
    );
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
