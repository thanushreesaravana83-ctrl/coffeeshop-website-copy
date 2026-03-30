const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());
app.use(express.static("public"));
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", 
    database: "nithyasbrewcoffeeshop"
});

db.connect((err) => {
    if (err) {
        console.log("Database error:", err);
    } else {
        console.log("MySQL Connected ");
    }
});


app.get("/cart", (req, res) => {
    db.query("SELECT * FROM cart", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.post("/cart", (req, res) => {
    const item = req.body.item;
    db.query("INSERT INTO cart (item) VALUES (?)", [item], (err) => {
        if (err) throw err;
        res.send("Item added");
    });
});
app.delete("/cart/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM cart WHERE id = ?", [id], (err) => {
        if (err) throw err;
        res.send("Item deleted");
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
























































