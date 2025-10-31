import React from 'react';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-left-spacer"></div>

      <div className="header-center">
        <a href="/" className="header-title-link">
          <h1>🎬 Kampüs Film Kulübü</h1>
        </a>
      </div>

      <nav className="header-nav-right">
        <a href="/" className="nav-link modern-button active">
          Ana Sayfa
        </a>
      </nav>
    </header>
  );
};

export default Header;