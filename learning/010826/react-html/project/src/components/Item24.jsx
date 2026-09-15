import { useState } from 'react';
import './Item24.css';

function Item24() {
  const [number, setNumber] = useState('');
  const [items, setItems] = useState([]);

  const onButtonClick = () => {
    const count = Number(number);

    if (Number.isInteger(count) && count > 0) {
      const newItems = [];

      for (let index = 1; index <= count; index++) {
        newItems.push(index);
      }

      setItems(newItems);
    } else {
      window.alert('You need to input a positive number');
    }
  };

  return (
    <div className="item24-container">
      <h2>List of Names</h2>
      <div className="item24-form">
        <input
          className="item24-input"
          min="1"
          max="999"
          placeholder="Number"
          type="number"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
        />
        <button className="item24-button" type="button" onClick={onButtonClick}>
          Print
        </button>
      </div>
      <ul className="item24-list">
        {items.map((item) => (
          <li className="item24-list-item" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Item24;
