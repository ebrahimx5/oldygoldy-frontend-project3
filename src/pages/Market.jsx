import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/market.css";

function Market({ user }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/products`);
        setProducts(res.data.products || []);
      } catch (err) {
        console.error(err);
      }
    }
    fetchProducts();
  }, []);

  async function addToCart(productId) {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please sign in to add products to your cart");
        return;
      }

      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/cart`,
        { productId, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Product added to cart!");
    } catch (err) {
      console.error("Error adding to cart:", err.response?.data || err.message);
    }
  }

  return (
    <div className="market-container">
      <h1 className="market-title">Oldy Goldy Marketplace</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            {product.image && (
              <img src={product.image} alt={product.name} />
            )}
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">Price: ${product.price}</p>
            {user ? (
              <button onClick={() => addToCart(product._id)}>Add to Cart</button>
            ) : (
              <p className="signin-warning">Sign in to add products to your cart</p>
            )}
          </div>
        ))}
      </div>
      <footer className="market-footer">
        <p>© 2026 Oldy Goldy Project</p>
        <p>Contact: oldygoldy@gmail.com</p>
      </footer>
    </div>
  );
}

export default Market;
