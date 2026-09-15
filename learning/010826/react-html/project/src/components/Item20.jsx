import { useState } from 'react';
import './Item20.css';

function Item20() {
  const [fullName, setFullName] = useState('');

  const handleButtonClick = () => {
    const firstName = document.getElementById('item20-first-name').value;
    const lastName = document.getElementById('item20-last-name').value;

    setFullName(`Full name: ${firstName} ${lastName}`);
  };

  return (
    <main className="item20-page">
      <section className="item20-container">
        <h2>Enter Your Names</h2>
        <input
          id="item20-first-name"
          className="item20-input"
          type="text"
          placeholder="First Name"
        />
        <input
          id="item20-last-name"
          className="item20-input"
          type="text"
          placeholder="Last Name"
        />
        <button
          className="item20-button"
          type="button"
          onClick={handleButtonClick}
        >
          Show Full Name
        </button>
        <div className="item20-fullname" aria-live="polite">
          {fullName}
        </div>
      </section>
    </main>
  );
}

export default Item20;
