export default function Navbar({ cartCount, onCartClick, searchQuery, setSearchQuery }) {
  return (
    <nav className="navbar glass">
      <div className="nav-brand">
        🛒 FreshGrocer
      </div>
      <div className="search-bar">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for groceries..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <button className="cart-button" onClick={onCartClick}>
        🛍️
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </nav>
  );
}
