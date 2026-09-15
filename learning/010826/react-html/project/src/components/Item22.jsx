import { useState } from 'react';
import './Item22.css';
function Item22() {
  const [isLarger, setIsLarger] = useState(false);
  const [isRed, setIsRed] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const onLargerButtonClick = () => {
    setIsLarger(!isLarger);
  };

  const onColorButtonClick = () => {
    setIsRed(!isRed);
  };

  const onVisibilityButtonClick = () => {
    setIsHidden(!isHidden);
  };

  let className = '';

  if (isLarger) {
    className += ' larger';
  }
  if (isRed) {
    className += ' red';
  }
  if (isHidden) {
    className += ' invisible';
  }

  let sizeButtonText = 'Make the box become larger';
  if (isLarger) {
    sizeButtonText = 'Make the box become smaller';
  }

  return (
    <div>
      <div className="container">
        <div className="options">
          <button className="button changeColour" onClick={onColorButtonClick}>
            Change the box background to "red"
          </button>
          <button
            className="button warning changeSize"
            onClick={onLargerButtonClick}
          >
            {sizeButtonText}
          </button>
          <button
            className="button danger visibility"
            onClick={onVisibilityButtonClick}
          >
            Hide the box
          </button>
        </div>
      </div>
      <div className={`box ${className}`}></div>
    </div>
  );
}
export default Item22;
