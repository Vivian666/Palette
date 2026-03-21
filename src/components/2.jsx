import React from 'react';
import './components.css';

function Header(props) {
  return (
    <header>
      <h1>{props.title}</h1>
    </header>
  );
}

function Footer(props) {
  return (
    <footer>
      <p>{props.tagline}</p>
      <p>{props.copyright}</p>
    </footer>
  );
}

function App() {
  const title = "Welcome to My React App";
  const tagline = "Building great apps with React";
  const copyright = "© 2025 MyApp, All Rights Reserved";

  return (
    <div className="header-footer-container">
      <Header title={title} />
      <div className="content-area">
        <p>Main content goes here</p>
      </div>
      <Footer tagline={tagline} copyright={copyright} />
    </div>
  );
}

export default App;
