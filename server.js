const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // your MySQL username
  password: 'root',       // your MySQL password ('' if none)
  database: 'powergym'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected!');
});

// POST route to save contact form data
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  const sql = 'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)';
  db.query(sql, [name, email, message], (err, result) => {
    if (err) throw err;
    res.send({ success: true, message: 'Message saved!' });
  });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});