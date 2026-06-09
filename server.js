const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

console.log("Server starting...");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Sahana@123",  
    database: "item_management"
});

db.connect((err) => {
    if (err) {
        console.log("❌ DB Error:", err);
    } else {
        console.log("✅ MySQL Connected");
    }
});


app.get("/", (req, res) => {
    res.send("Backend running 🚀");
});


app.get("/api/items", (req, res) => {

    const sql = `
        SELECT 
            items.id,
            items.name,
            items.stock_available,
            item_types.type_name,
            items.purchase_date
        FROM items
        JOIN item_types ON items.item_type_id = item_types.id
        ORDER BY items.id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "DB Error" });
        }

        res.json(results);
    });
});


app.post("/api/items", (req, res) => {

    const { name, purchase_date, stock_available, item_type_id } = req.body;

    const sql = `
        INSERT INTO items (name, purchase_date, stock_available, item_type_id)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [name, purchase_date, stock_available ? 1 : 0, item_type_id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({ message: "DB Error" });
            }

            res.json({
                message: "Item added successfully",
                id: result.insertId
            });
        }
    );
});


app.post("/api/purchase", (req, res) => {

    const items = req.body.items;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: "No items" });
    }

    const sql = `
        INSERT INTO items
        (name, purchase_date, stock_available, item_type_id)
        VALUES (?, ?, ?, ?)
    `;

    let count = 0;

    items.forEach(item => {

        db.query(sql, [
            item.name,
            item.purchase_date,
            item.stock_available ? 1 : 0,
            item.item_type_id
        ], (err) => {

            if (err) console.log(err);

            count++;

            if (count === items.length) {
                res.json({ message: "Purchase saved successfully" });
            }
        });
    });
});



app.delete("/api/items/:id", (req, res) => {

    db.query("DELETE FROM items WHERE id = ?", [req.params.id], (err) => {
        if (err) {
            return res.status(500).json({ message: "DB Error" });
        }

        res.json({ message: "Deleted successfully" });
    });
});


app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});