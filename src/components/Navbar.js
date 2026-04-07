function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          Stock Management
        </div>
        <ul className="navbar-menu">
          <li><a href="#home" className="navbar-link">Home</a></li>
          <li><a href="#products" className="navbar-link">Products</a></li>
          <li><a href="#about" className="navbar-link">About</a></li>
          <li><a href="#contact" className="navbar-link">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
