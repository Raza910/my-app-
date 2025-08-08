import React from 'react';
import { Link } from 'react-router-dom';

/**
 * A responsive navigation bar component for a React application.
 * It includes a brand link, navigation links, a color palette switcher,
 * and a dark mode toggle switch.
 * @param {object} props - The component's props.
 * @param {string} props.title - The title for the navbar brand.
 * @param {string} props.mode - The current mode of the application ('light' or 'dark').
 * @param {function} props.toggleMode - A function to toggle the application mode.
 */
export default function Navbar(props) {
  return (
    // The main navigation bar, using a template literal for dynamic class names.
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode} shadow-lg rounded-xl`}>
      <div className="container-fluid flex items-center justify-between">
        {/* Navbar brand link, uses 'to' for React Router */}
        <Link className="navbar-brand text-xl font-bold text-gray-800 dark:text-white" to="/">
          {props.title}
        </Link>
        
        {/* Bootstrap toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* The collapsible content of the navbar */}
        <div className="collapse navbar-collapse flex-grow" id="navbarSupportedContent">
          {/* Navigation links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 flex items-center">
            <li className="nav-item">
              <Link className="nav-link active px-4 py-2 hover:text-gray-400" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-4 py-2 hover:text-gray-400" to="/About">
                About
              </Link>
            </li>
          </ul>

          {/* Color palette and dark mode switch container */}
          <div className="d-flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
            {/* Color palette for changing the theme color */}
            <div className="flex space-x-2">
              <div
                className="bg-primary rounded-full cursor-pointer h-8 w-8 transition-transform transform hover:scale-110 border-2 border-transparent hover:border-gray-300"
                onClick={() => props.toggleMode('primary')}
                style={{ backgroundColor: '#0d6efd' }} // Explicit background color
              ></div>
              <div
                className="bg-danger rounded-full cursor-pointer h-8 w-8 transition-transform transform hover:scale-110 border-2 border-transparent hover:border-gray-300"
                onClick={() => props.toggleMode('danger')}
                style={{ backgroundColor: '#dc3545' }}
              ></div>
              <div
                className="bg-warning rounded-full cursor-pointer h-8 w-8 transition-transform transform hover:scale-110 border-2 border-transparent hover:border-gray-300"
                onClick={() => props.toggleMode('warning')}
                style={{ backgroundColor: '#ffc107' }}
              ></div>
              <div
                className="bg-success rounded-full cursor-pointer h-8 w-8 transition-transform transform hover:scale-110 border-2 border-transparent hover:border-gray-300"
                onClick={() => props.toggleMode('success')}
                style={{ backgroundColor: '#198754' }}
              ></div>
            </div>

            {/* Dark mode switch */}
            <div className={`form-check form-switch text-${props.mode === 'dark' ? 'light' : 'dark'}`}>
              <input
                className="form-check-input"
                onClick={() => props.toggleMode(props.mode === 'dark' ? 'light' : 'dark')}
                type="checkbox"
                id="flexSwitchCheckDefault"
                checked={props.mode === 'dark'}
              />
              <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
                Enable DarkMode
              </label>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
