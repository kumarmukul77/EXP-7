import React from "react";

const ProductModal = ({ product, onClose }) => {
  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <div style={{
        background: "white",
        borderRadius: "10px",
        padding: "2rem",
        width: "400px"
      }}>
        <h2>{product.name}</h2>
        <p><b>Price:</b> ₹{product.price}</p>
        <p><b>Category:</b> {product.category}</p>
        <p><b>Description:</b> {product.description}</p>
        <p><b>Stock:</b> {product.stock}</p>
        <button onClick={onClose} style={{
          marginTop: "1rem",
          background: "#007bff",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px"
        }}>Close</button>
      </div>
    </div>
  );
};

export default ProductModal;
