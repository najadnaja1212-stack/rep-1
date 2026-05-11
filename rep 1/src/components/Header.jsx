function Header({ cartCount, setCartOpen }) {
  return (
    <header className="header">
      <div>
        <h1>QuickCart Product store</h1>
        <p>Your simple shopping app</p>
      </div>

      <div
        className="cart-icon"
        onClick={() => setCartOpen(true)}
      >
        🛒 Cart ({cartCount})
      </div>
    </header>
  );
}

export default Header;