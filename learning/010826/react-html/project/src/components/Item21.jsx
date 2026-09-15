import { useState } from 'react';
import './Item21.css';

function Item21() {
  const [inputValue, setInputValue] = useState('');

  const handleButtonClick = () => {};

  return (
    <main className="item21-page">
      <section className="item21-container">
        <h2>Convert to Uppercase</h2>
        <input
          id="item21-input"
          className="item21-input"
          type="text"
          placeholder="Enter text here"
        />

        <button
          className="item21-button"
          type="button"
          onClick={handleButtonClick}
        >
          convert to uppercase{' '}
        </button>
        <div className="item21-result"></div>
      </section>
    </main>
  );
}

export default Item21;
