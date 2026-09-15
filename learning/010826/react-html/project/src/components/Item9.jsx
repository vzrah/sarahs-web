import './Item9.css';
import { useState } from 'react';

function Item9() {
  const [titleText, setTitleText] = useState('Hello ...');
  const [titleHTML, setTitleHTML] = useState('');

  const simpleIntro = () => {
    setTitleText("Hello, I'm Sarah, almost 14 years old!");
    setTitleHTML('');
  };

  const fancyIntro = () => {
    setTitleText('');
    setTitleHTML(
      `Hello, I'm <span class="name">Sarah</span>, <span class="age">almost 14 years old</span>!`,
    );
  };

  return (
    <div className="container">
      <div>
        <h1 className="title">
          {titleHTML ? (
            <span dangerouslySetInnerHTML={{ __html: titleHTML }} />
          ) : (
            titleText
          )}
        </h1>
        <div className="content"></div>
      </div>
      <div>
        <button className="button" onClick={simpleIntro}>
          Simple introduction
        </button>
        <button className="button fancy-intro-button" onClick={fancyIntro}>
          Fancy introduction
        </button>
      </div>
    </div>
  );
}

export default Item9;
