import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <h1>♛ Lichess MERN App</h1>
        <ul className="nav-links">
          <li>
            <Link to="/" className={isActive('/')}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/profile" className={isActive('/profile')}>
              Profile
            </Link>
          </li>
          <li>
            <Link to="/leaderboards" className={isActive('/leaderboards')}>
              Leaderboards
            </Link>
          </li>
          <li>
            <Link to="/tournaments" className={isActive('/tournaments')}>
              Tournaments
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;