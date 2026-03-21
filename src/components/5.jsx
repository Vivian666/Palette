import React, { useState } from 'react';
import './components.css';

const BasicFigure = ({ imageUrl, caption }) => {
  return (
    <div className="gallery-figure">
      <img src={imageUrl} alt={caption} />
      <p className="gallery-caption">{caption}</p>
    </div>
  );
};

const FigureList = () => {
    const [figures, setFigures] = useState([
        { imageUrl: 'https://picsum.photos/400', caption: 'Random Image 1' },
        { imageUrl: 'https://picsum.photos/400', caption: 'Random Image 2' },
        { imageUrl: 'https://picsum.photos/400', caption: 'Random Image 3' },
        { imageUrl: 'https://picsum.photos/400', caption: 'Random Image 4' },
    ]);

    const addFigure = () => {
        const newFigure = {
            imageUrl: `https://picsum.photos/400?random=${figures.length + 1}`,
            caption: `Random Image ${figures.length + 1}`,
        };
        setFigures([...figures, newFigure]);
    };

    const removeFigure = () => {
        const updatedFigures = figures.slice(0, -1);
        setFigures(updatedFigures);
    };

    return (
        <div className="gallery-container">
            <div className="gallery-buttons">
                <button onClick={addFigure} className="gallery-btn add">Add Image</button>
                <button onClick={removeFigure} className="gallery-btn remove">Remove Image</button>
            </div>
            <div className="gallery-grid">
                {figures.map((figure, index) => (
                    <BasicFigure key={index} imageUrl={figure.imageUrl} caption={figure.caption} />
                ))}
            </div>
        </div>
    );
};

const App = () => {
  return (
    <div className="gallery-container">
      <h1>Dynamic Image Gallery</h1>
      <FigureList />
    </div>
  );
};

export default App;
