import { Link } from "react-router-dom";
import { useContext } from "react";

import products from "../data/products";
import CartContext from "../context/CartContext";

function Header({ setCartOpen }) {
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <header className="header">
      <div className="header-top">
        <h1>QuickCart</h1>

        <div className="header-actions">
          <button
            className="cart-icon"
            onClick={() => setCartOpen(true)}
            type="button"
          >
            🛒 Cart ({cartCount})
          </button>
          <Link className="cart-link" to="/cart">
            View Cart
          </Link>
        </div>
      </div>

      <nav>
        <Link to="/">Home</Link>
        {categories.map((category) => (
          <Link
            key={category}
            to={`/category/${encodeURIComponent(category)}`}
          >
            {category}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;