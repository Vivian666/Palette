import React, { useState } from 'react';
import './components.css';

function App() {
  const [text, setText] = useState('');

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="dynamic-text-container">
      <h1>Dynamic Text Display</h1>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type something..."
      />
      <div className="typed-wrapper">
        <p className="typed-label">You typed:</p>
        <p className="typed-content">{text}</p>
      </div>
    </div>
  );
}

export default App;
