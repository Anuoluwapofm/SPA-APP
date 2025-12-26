import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// --- Navigation ---
const Navbar = () => (
  <nav
    style={{
      padding: "15px",
      background: "#222",
      display: "flex",
      gap: "20px",
      borderBottom: "1px solid #444",
    }}
  >
    <Link to="/" style={{ color: "white", textDecoration: "none" }}>
      Home
    </Link>
    <Link to="/products" style={{ color: "white", textDecoration: "none" }}>
      Products
    </Link>
    <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
      Cart
    </Link>
  </nav>
);

// --- Home Page (Requirement: useState) ---
const Home = () => {
  const [count, setCount] = useState(0);
  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>
      <p>
        Welcome! This counter uses <strong>useState</strong>.
      </p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </div>
  );
};

// --- Products Page (Requirement: useEffect & Fetch) ---
const Products = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setIsLoading(false);
      });
  }, []);

  // Updated Loading State with Spinner
  if (isLoading) {
    return (
      <div
        style={{
          padding: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div className="spinner"></div>
        <h3>Loading products... Please wait.</h3>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: "8px" }}>
            {product.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- Cart Page ---
const Cart = () => (
  <div style={{ padding: "20px" }}>
    <h2>Your Cart</h2>
    <p>Cart is empty</p>
  </div>
);

// --- Main App ---
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  );
}
