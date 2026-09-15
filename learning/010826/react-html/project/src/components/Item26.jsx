import { useState } from 'react';
import './Item26.css';

function Item26() {
  const [isShowingDetails, setIsShowingDetails] = useState(false);

  const person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    occupation: 'Software engineer',
  };

  const onButtonClick = () => {
    setIsShowingDetails(!isShowingDetails);
  };

  return (
    <div className="item26-card">
      <h2 className="item26-card-title">Person Details</h2>
      <div className="item26-card-body">
        {isShowingDetails ? (
          <div>
            <p>
              <span className="item26-label">Name:</span> {person.firstName}{' '}
              {person.lastName}
            </p>
            <p>
              <span className="item26-label">Age:</span> {person.age}
            </p>
            <p>
              <span className="item26-label">Occupation:</span>{' '}
              {person.occupation}
            </p>
          </div>
        ) : (
          'Content hidden'
        )}
      </div>
      <div className="item26-card-footer">
        <button className="item26-button" type="button" onClick={onButtonClick}>
          {isShowingDetails ? 'Hide Details' : 'Show Details'}
        </button>
      </div>
    </div>
  );
}

export default Item26;
