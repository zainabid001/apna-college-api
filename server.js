require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const topicRoutes = require('./routes/topicRoutes');
const subTopicRoutes = require('./routes/subTopicRoutes');
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());


// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');

    }).catch(err => console.error(err));

app.get('/', (request, response) => {
    response.send(`<h2>Welcome to Backend App</h2>`);
});
// Routes
app.use('/users', userRoutes);
app.use('/topics', topicRoutes);
app.use('/sub-topics', subTopicRoutes);

app.listen(port, () => {
    console.log(`Express Server is started at : ${port}`);
});
