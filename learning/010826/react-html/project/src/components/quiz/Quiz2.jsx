import { useState } from 'react';

function Quiz2() {
  const [resultMessage, setResultMessage] = useState('');
  const [inputValue, setInputValue] = useState('');

  const isGreaterMessage = () => {
    if (Number(inputValue) > 10) {
      setResultMessage('Number is greater than 10!');
    } else {
      setResultMessage('Number is not greater than 10!');
    }
  };

  return (
    <div>
      <h1>2. number checker</h1>
      <button type="button" onClick={isGreaterMessage}>
        Is greater than 10
      </button>
      <input
        type="number"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />
      <div>{resultMessage}</div>
    </div>
  );
}

export default Quiz2;
