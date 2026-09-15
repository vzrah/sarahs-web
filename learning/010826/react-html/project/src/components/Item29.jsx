import { useState } from 'react';
import './Item29.css';

const movement = 10;

function Item29() {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const onDirectionButtonClick = (event) => {
    const direction = event.currentTarget.dataset.direction;

    setPosition((currentPosition) => {
      if (direction === 'up') {
        return { ...currentPosition, top: currentPosition.top - movement };
      }

      if (direction === 'right') {
        return { ...currentPosition, left: currentPosition.left + movement };
      }

      if (direction === 'down') {
        return { ...currentPosition, top: currentPosition.top + movement };
      }

      if (direction === 'left') {
        return { ...currentPosition, left: currentPosition.left - movement };
      }

      return currentPosition;
    });
  };

  return (
    <main className="item29-page">
      <div className="item29-control-container">
        <button
          className="item29-button"
          type="button"
          data-direction="up"
          onClick={onDirectionButtonClick}
        >
          Up
        </button>

        <div>
          <button
            className="item29-button"
            type="button"
            data-direction="left"
            onClick={onDirectionButtonClick}
          >
            Left
          </button>
          <button
            className="item29-button"
            type="button"
            data-direction="down"
            onClick={onDirectionButtonClick}
          >
            Down
          </button>
          <button
            className="item29-button"
            type="button"
            data-direction="right"
            onClick={onDirectionButtonClick}
          >
            Right
          </button>
        </div>
      </div>

      <div className="item29-box-container">
        <div
          className="item29-box"
          style={{ top: `${position.top}px`, left: `${position.left}px` }}
        />
      </div>
    </main>
  );
}

export default Item29;
