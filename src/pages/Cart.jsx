import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Cart.css";

function Cart() {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });

  useEffect(() => {
    async function fetchCart() {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/cart`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCart(res.data.cart || { items: [], totalPrice: 0 });
      } catch (err) {
        console.error(err);
      }
    }
    fetchCart();
  }, []);

  async function deleteItem(itemId) {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/cart/${itemId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCart((prev) => {
        const updatedItems = prev.items.filter(item => item._id !== itemId);
        const updatedTotal = updatedItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
        return { items: updatedItems, totalPrice: updatedTotal };
      });
    } catch (err) {
      console.error(err);
    }
  }

  async function updateQuantity(itemId, newQuantity) {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/cart/${itemId}`,
        { quantity: Number(newQuantity) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart(res.data.cart);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Cart</h1>
      <div className="cart-summary">
        <p>Total Products: {cart.items.length}</p>
        <p>Total Price: ${cart.totalPrice}</p>
      </div>

      <div className="cart-items">
        {cart.items.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          cart.items.map((item) => (
            <div className="cart-item" key={item._id}>
              <h3>{item.product.name}</h3>
              <p>{item.product.description}</p>
              <p>Price: ${item.product.price}</p>
              <p>
                Quantity:{" "}
                <input
                  type="number"
                  value={item.quantity}
                  min="1"
                  onChange={(e) => updateQuantity(item._id, e.target.value)}
                />
              </p>
              <button onClick={() => deleteItem(item._id)}>Delete</button>
            </div>
          ))
        )}
      </div>

      {cart.items.length > 0 && (
        <div className="checkout">
          <button className="checkout-btn">Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}

export default Cart;
