
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const courseRouter = require('./routes/courseRouter');

const app = express();

app.use(express.json());
app.use('/courses', courseRouter);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.log('Database connection error:', error.message);
    });
