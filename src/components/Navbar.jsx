
import { Link, NavLink } from "react-router-dom";
import "../styles/navbar.css";

function Navbar({ cartCount = 0 }) {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          Shop<span>Ease.</span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <a href="#products">Products</a>
        </nav>

        <Link to="/cart" className="cart-link">
          <span className="cart-icon">🛒</span>
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </Link>

      </div>
    </header>
  );
}

export default Navbar;
