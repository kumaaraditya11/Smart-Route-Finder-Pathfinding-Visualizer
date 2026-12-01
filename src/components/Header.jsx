function Header() {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-icon">⌘</div>
        <h2>PathFinder<span>.</span></h2>
      </div>

      <div className="header-right">
        <span className="status-dot"></span>
        <span>Interactive Visualizer</span>
      </div>
    </header>
  );
}

export default Header;