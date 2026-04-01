const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Sravani@2001', // your password
    database: 'ecommerce'
});

db.connect((err) => {
    if (err) {
        console.log('DB connection failed:', err);
    } else {
        console.log('Connected to MySQL');
    }
});
/*
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('My eCommerce Backend is running');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

*/
const express = require('express');
const app = express();

app.use(express.json()); 
// Fake product data (for now)
/*
const products = [
    { id: 1, name: "iPhone", price: 1000 },
    { id: 2, name: "Laptop", price: 1500 },
    { id: 3, name: "Headphones", price: 200 },
    { id: 4, name: "Smart Watch", price: 300 }
];
*/
// GET API
/*
app.get('/products', (req, res) => {
    res.json(products);
});
*/

/*app.post('/products', (req, res) => {
    if (!req.body) {
        return res.status(400).json({ error: "No data sent" });
    }

    const { id, name, price } = req.body;

    const sql = 'INSERT INTO products (id, name, price) VALUES (?, ?, ?)';

    db.query(sql, [id, name, price], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Failed to insert product' });
        }

        res.json({ message: "Product added to DB" });
    });
});*/
app.post('/products', (req, res) => {
    const { name, price } = req.body;

    const sql = 'INSERT INTO products (name, price) VALUES (?, ?)';

    db.query(sql, [name, price], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Product added",
            id: result.insertId
        });
    });
});
/*app.post('/products', (req, res) => {
    const { id, name, price } = req.body;

    const sql = 'INSERT INTO products (id, name, price) VALUES (?, ?, ?)';

    db.query(sql, [id, name, price], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Failed to insert product' });
        }

        res.json({
            message: "Product added to DB",
            result
        });
    });
});*/
/*app.get('/products', (req, res) => {
    const sql = 'SELECT * FROM products';

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Failed to fetch products' });
        }

        res.json(results);
    });
});*/
/* // POST API (Add product)
app.post('/products', (req, res) => {
    const newProduct = req.body;
    products.push(newProduct);
    res.json({
        message: "Product added",
        product: newProduct
    });
});
*/
/*
app.post('/products', (req, res) => {
    const newProduct = req.body;
    console.log(newProduct);

    products.push(newProduct);

    res.json({
        message: "Product added",
        product: newProduct
    });
});
*/

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
app.get('/products', (req, res) => {
    const sql = 'SELECT * FROM products';

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Failed to fetch products' });
        }

        res.json(results);
    });
});

//get single product 
app.get('/products/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'SELECT * FROM products WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
});

//update product
app.put('/products/:id', (req, res) => {
    const id = req.params.id;
    const { name, price } = req.body;

    const sql = 'UPDATE products SET name = ?, price = ? WHERE id = ?';

    db.query(sql, [name, price, id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Product updated" });
    });
});

// delete product 
app.delete('/products/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'DELETE FROM products WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Product deleted" });
    });
});
/* // API to get all products
app.get('/products', (req, res) => {
    res.json(products);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
*/