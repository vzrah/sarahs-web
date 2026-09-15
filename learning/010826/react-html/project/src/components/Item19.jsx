import './Item19.css';

function Item19() {
  const handleButtonClick = () => {
    document.getElementById('item19-input').value = 'A button is clicked';
  };

  return (
    <div className="item19-container">
      <input id="item19-input" className="item19-input" type="text" />
      <button
        className="item19-button"
        type="button"
        onClick={handleButtonClick}
      >
        Click me to change the input value
      </button>
    </div>
  );
}

export default Item19;
