// src/index.js
import React from 'react'; // Import React library to use JSX and React features
import ReactDOM from 'react-dom/client'; // Import ReactDOM for rendering the app to the DOM
import App from './App'; // Import the main App component
import './App.css'; // Import the CSS file for global styles

// Create a root element to render the React app into the HTML file (public/index.html)
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component inside the root element
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);