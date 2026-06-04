import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
const Header = (props) => {
  const { branding } = props;

  const headerStyle = {
    backgroundColor: 'teal',
    fontFamily: 'Verdana, sans-serif',
    fontStyle: 'italic'
  };

  const linkStyle = { color: 'white' };

  return (
    <nav className="navbar navbar-expand-sm mb-3 py-0" style={headerStyle}>
      <div className="container">
        <a href="/" className="navbar-brand" style={linkStyle}>
          {branding}
        </a>
        <div>
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link" style={linkStyle}>
                <i className="fas fa-home">Home</i>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact/add" className="nav-link" style={linkStyle}>
                <i className="fas fa-plus">Add</i>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" style={linkStyle}>
                <i className="fas fa-question">About</i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

Header.defaultProps = {
  branding: 'My App',
};

Header.propTypes = {
  branding: PropTypes.string.isRequired,
};

export default Header;
