import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Dashboard() {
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

  return (
    <div>
      <h1>Dashboard</h1>

      <section>
        <h2>Overview</h2>
        <p>Purchased Products: {cart.items.length}</p>
        <p>Total Price: ${cart.totalPrice}</p>
      </section>

      <section>
        <Link to="/cart">
          <button>View My Cart</button>
        </Link>
      </section>

      <section>
        <p>Go to the marketplace to explore more products:</p>
        <Link to="/market">
          <button>View Marketplace</button>
        </Link>
      </section>
    </div>
  );
}

export default Dashboard;
