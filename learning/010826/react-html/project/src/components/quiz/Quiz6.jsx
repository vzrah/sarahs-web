import { useState } from 'react';

function Quiz6() {
  const [result, setResult] = useState('');
  let array = [1, 2, 4, 500]; //5

  const onButtonClick = () => {
    let largestNumber = 0;
    for (let i = 0; i < array.length; i++) {
      if (array[i] > largestNumber) {
        largestNumber = array[i];
      }
    }
    setResult(largestNumber);
  };

  return (
    <div>
      <h1>6. find the largest number</h1>
      <button type="button" onClick={onButtonClick}>
        find largest number
      </button>
      <div>{result}</div>
    </div>
  );
}

export default Quiz6;
