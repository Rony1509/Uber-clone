
const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const cors = require('cors');
const connectTODb = require('./db/db');

connectTODb();
app.use(cors());


app.get('/', (req, res) => {
    res.send('Hello Bangladesh!');
});


module.exports =app;
