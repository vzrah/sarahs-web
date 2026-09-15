import { useState } from 'react';

function Quiz1() {
  const [message, setMessage] = useState('');

  function onButtonClick() {
    alert(message);
  }

  return (
    <div>
      <h1>1. name alert</h1>
      <button type="button" onClick={onButtonClick}>
        display message
      </button>
      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
    </div>
  );
}

export default Quiz1;
