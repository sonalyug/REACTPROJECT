// Import React and useState hook to manage state
import React, { useState } from 'react';
// Import CSS file for styling
import './App.css';

// Main App component
function App() {
  // useState to manage the text in the textarea
  const [text, setText] = useState('');

  // Function to handle text change in the textarea
  const handleTextChange = (event) => {
    setText(event.target.value); // Update text state with the textarea value
  };

  // Function to convert text to uppercase
  const toUpperCase = () => {
    setText(text.toUpperCase()); // Convert text to uppercase and update state
  };

  // Function to convert text to lowercase
  const toLowerCase = () => {
    setText(text.toLowerCase()); // Convert text to lowercase and update state
  };

  // Function to remove extra spaces
  const removeExtraSpaces = () => {
    // Replace multiple spaces with a single space and trim leading/trailing spaces
    const newText = text.split(/\s+/).join(' ').trim();
    setText(newText); // Update text state
  };

  // Function to capitalize the first letter of each word
  const capitalizeWords = () => {
    // Split text into words, capitalize first letter, and join back
    const newText = text
      .toLowerCase() // Convert to lowercase first
      .split(' ') // Split into array of words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize first letter
      .join(' '); // Join words back with spaces
    setText(newText); // Update text state
  };

  // Function to calculate word count
  const getWordCount = () => {
    // Trim text and split by spaces, filter out empty strings
    const words = text.trim().split(/\s+/);
    // Return word count, or 0 if text is empty
    return text.trim() === '' ? 0 : words.length;
  };

  // JSX to render the UI
  return (
    <div className="app">
      {/* App title */}
      <h1>Text Manipulator</h1>
      
      {/* Textarea for user input */}
      <textarea
        value={text} // Bind textarea value to text state
        onChange={handleTextChange} // Update text state on change
        placeholder="Enter your text here"
        rows="5" // Set textarea height
        className="text-input"
      />
      
      {/* Container for buttons */}
      <div className="button-container">
        {/* Button to convert to uppercase */}
        <button onClick={toUpperCase}>Uppercase</button>
        {/* Button to convert to lowercase */}
        <button onClick={toLowerCase}>Lowercase</button>
        {/* Button to remove extra spaces */}
        <button onClick={removeExtraSpaces}>Remove Extra Spaces</button>
        {/* Button to capitalize words */}
        <button onClick={capitalizeWords}>Capitalize Words</button>
      </div>
      
      {/* Display word count */}
      <p>Word Count: {getWordCount()}</p>
    </div>
  );
}

// Export the App component
export default App;