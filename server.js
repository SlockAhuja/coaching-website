const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./students.db');
const PORT = process.env.PORT || 3000;

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT,
    address TEXT,
    phone TEXT,
    birthdate TEXT,
    mother_name TEXT,
    father_occupation TEXT,
    std TEXT,
    medium TEXT
  )`);
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/add-student', (req, res) => {
  const { full_name, address, phone, birthdate, mother_name, father_occupation, std, medium } = req.body;
  db.run(`INSERT INTO students (full_name, address, phone, birthdate, mother_name, father_occupation, std, medium) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, 
    [full_name, address, phone, birthdate, mother_name, father_occupation, std, medium], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: this.lastID });
  });
});

app.get('/students', (req, res) => {
  db.all(`SELECT * FROM students`, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.put('/update-student/:id', (req, res) => {
  const id = req.params.id;
  const { full_name, address, phone, birthdate, mother_name, father_occupation, std, medium } = req.body;
  db.run(`UPDATE students SET full_name = ?, address = ?, phone = ?, birthdate = ?, mother_name = ?, father_occupation = ?, std = ?, medium = ? WHERE id = ?`, 
    [full_name, address, phone, birthdate, mother_name, father_occupation, std, medium, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ changes: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});