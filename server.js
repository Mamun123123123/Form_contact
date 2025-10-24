const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(__dirname)); 


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "formdb",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;
  const sql = "INSERT INTO users (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) throw err;
    res.send("<h2>Data inserted successfully!</h2>");
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
