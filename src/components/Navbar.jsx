export default function Navbar({ cartCount, activeSection, onSelectSection }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-badge">🍽️</span>
        <span className="brand-name">FoodExpress</span>
      </div>

      <nav className="navbar-links" aria-label="Main navigation">
        <button
          type="button"
          className={`nav-btn ${activeSection === "menu" ? "active" : ""}`}
          onClick={() => onSelectSection("menu")}
        >
          Menu
        </button>
        <button
          type="button"
          className={`nav-btn ${activeSection === "orders" ? "active" : ""}`}
          onClick={() => onSelectSection("orders")}
        >
          Orders
        </button>
      </nav>

      <button
        type="button"
        className="cart-pill"
        onClick={() => onSelectSection("menu")}
      >
        <span>🛒 Cart</span>
        <span className="cart-count-badge">{cartCount}</span>
      </button>
    </header>
  );
}