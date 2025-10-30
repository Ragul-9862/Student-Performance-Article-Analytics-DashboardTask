const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;

const authRoutes = require('./routes/auth');
const articlesRoutes = require('./routes/articles');
const trackingRoutes = require('./routes/tracking');
const highlightsRoutes = require('./routes/highlights');
const analyticsRoutes = require('./routes/analytics');
const categoriesRoutes = require('./routes/categoryRoutes');

const app = express();
app.use(cors());
app.use(bodyParser({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));


app.use('/uploads', express.static('uploads'));


app.use('/api/auth', authRoutes);
app.use('/api/articles', articlesRoutes);
app.use('/api/tracking', trackingRoutes);
app.use('/api/student/highlights', highlightsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/categories', categoriesRoutes);

// basic health route
app.get('/', (req,res) => res.send('Learning analytics API'));

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});

module.exports = app;
