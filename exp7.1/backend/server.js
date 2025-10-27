const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
let products = require("./data");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get a single product
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  product ? res.json(product) : res.status(404).json({ error: "Product not found" });
});

// Add a new product
app.post("/api/products", (req, res) => {
  const { name, price, category, description, stock } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category,
    description,
    stock
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
