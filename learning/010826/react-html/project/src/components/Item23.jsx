import { useState } from 'react';
import './Item23.css';
function Item23() {
  const [names, setNames] = useState([]);
  const onButtonClick = () => {
    // setNames(['Alice', 'Bob', 'Charlie', 'Diana', 'Edward']);
    setNames([
      { id: 1, name: 'Sarah', age: 81, city: 'Sydney', country: 'Australia' },
      { id: 2, name: 'Sai', age: 18, city: 'Perth', country: 'Australia' },
      { id: 3, name: 'Putin', age: 67, city: 'Moscow', country: 'Russia' },
    ]);
  };

  return (
    <div className="body">
      <div className="container shadow">
        <h2>List of Names</h2>
        <button className="button" type="button" onClick={onButtonClick}>
          Print Names
        </button>
      </div>
      <ul className="list">
        {names.map((currentItem) => (
          <li className="container list-item shadow" key={currentItem.id}>
            {currentItem.name} {currentItem.age} {currentItem.city}
          </li>
        ))}
      </ul>
      <h1>Australians Only</h1>
      <ul className="list">
        {names
          .filter((currentItem) => {
            return currentItem.country === 'Australia';
          })
          .map((currentItem, index) => {
            return (
              <li key={currentItem.id}>
                {index + 1}. {currentItem.name} {currentItem.age}{' '}
                {currentItem.city}
              </li>
            );
          })}
      </ul>
    </div>
  );
}

export default Item23;
