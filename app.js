const express = require('express');
const cors = require('cors');
require('dotenv').config();

const bookRoutes = require('./routes/bookRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/books', bookRoutes);
// POST     http://localhost:3000/books/
// PUT      http://localhost:3000/books/
// DELETE   http://localhost:3000/books/
// GET      http://localhost:3000/books/



const port = process.env.port || 3000;

app.listen(port, () => {
 console.log(`Server is running on port ${port}`); 
});