import { useState } from 'react';

function Quiz3() {
  const [lastColour, setLastColour] = useState('');

  const colours = ['red', 'green', 'blue'];

  const getLastColour = () => {
    setLastColour(colours[colours.length - 1]);
  };

  return (
    <div>
      <h1>3. colour list display</h1>
      <button type="button" onClick={getLastColour}>
        last colour of array
      </button>
      <div>{lastColour}</div>
    </div>
  );
}

export default Quiz3;
