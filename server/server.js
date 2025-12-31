const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const businessRoutes = require('./src/routes/businessRoutes');
const newsletterRoutes = require('./src/routes/newsletterRoutes');
const adminRoutes = require('./src/routes/adminRoutes');

app.get('/', (req, res) => {
  res.send('Small Business Directory API is running');
});

app.use('/api/businesses', businessRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/admin', adminRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
