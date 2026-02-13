import React from "react";
import "./ProductCard.css";

function ProductCard(props) {
  return (
    <div className="product-card">
      <div className="image-box">
        <div className="image-placeholder"></div>
      </div>

      <h2>{props.name}</h2>
      <p className="price">${props.price}</p>

      {props.inStock ? (
        <span className="stock in-stock">In Stock</span>
      ) : (
        <span className="stock out-stock">Out of Stock</span>
      )}
    </div>
  );
}

export default ProductCard;
