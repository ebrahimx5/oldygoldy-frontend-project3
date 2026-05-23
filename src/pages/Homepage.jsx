import { Link } from "react-router-dom";
import "../styles/homepage.css";

function Homepage() {
  return (
    <div>
      <section>
        <h1>Welcome to OLdyGoldy</h1>
        <p>
          OLdyGoldy is your trusted online marketplace for discovering unique
          vintage and second-hand treasures. Browse products with history,
          character, and affordable prices.
        </p>
        <Link to="/market">
          <button>Explore Marketplace</button>
        </Link>
      </section>

      <section>
        <h2>Why OLdyGoldy?</h2>
        <p>
          We believe every item has a story. Our marketplace connects people
          who value authenticity, sustainability, and affordable shopping.
          Whether you're looking for a rare collectible or a simple everyday
          item, OLdyGoldy makes it easy to find and buy.
        </p>
      </section>

      <section>
        <h2>Join Our Community</h2>
        <p>
          Sign up today and start exploring products, building your cart, and
          enjoying a personalized dashboard that keeps track of your purchases.
        </p>
        <div>
          <Link to="/sign-up">
            <button>Sign Up</button>
          </Link>
          <Link to="/sign-in">
            <button>Sign In</button>
          </Link>
        </div>
      </section>

      <footer>
        <p>© 2026 OLdyGoldy Project</p>
        <p>Contact: oldygoldy@gmail.com</p>
      </footer>
    </div>
  );
}

export default Homepage;
