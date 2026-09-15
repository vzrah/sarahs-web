import { useState } from 'react';

function Quiz5() {
  const [result, setResult] = useState('');
  const numbers = [5, 10, 15, 20]; //50

  const sumOfNumbers = () => {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
      total += numbers[i];
    }

    setResult(`total of ${numbers} is  ${total}`);
  };

  return (
    <div>
      <h1>5. number sum</h1>
      <button type="button" onClick={sumOfNumbers}>
        sum of all numbers
      </button>
      <div>{result}</div>
    </div>
  );
}

export default Quiz5;
