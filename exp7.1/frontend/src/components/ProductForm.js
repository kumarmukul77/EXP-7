import React, { useState } from "react";
import axios from "axios";

const ProductForm = ({ onProductAdded }) => {
  const [formData, setFormData] = useState({
    name: "", price: "", category: "", description: "", stock: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/api/products", formData);
    setFormData({ name: "", price: "", category: "", description: "", stock: "" });
    onProductAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", marginTop: "2rem" }}>
      <input name="name" placeholder="Product name" value={formData.name} onChange={handleChange} required style={{ margin: "5px", padding: "8px" }} />
      <input name="price" placeholder="Price" type="number" value={formData.price} onChange={handleChange} required style={{ margin: "5px", padding: "8px" }} />
      <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} required style={{ margin: "5px", padding: "8px" }} />
      <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required style={{ margin: "5px", padding: "8px" }} />
      <input name="stock" placeholder="Stock" type="number" value={formData.stock} onChange={handleChange} required style={{ margin: "5px", padding: "8px" }} />
      <button type="submit" style={{
        background: "#28a745", color: "white", padding: "10px 20px",
        border: "none", borderRadius: "5px", cursor: "pointer"
      }}>Add Product</button>
    </form>
  );
};

export default ProductForm;
