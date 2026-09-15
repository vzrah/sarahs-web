import { useState } from 'react';

function Quiz4() {
  const [favsList, showFavsList] = useState(false);
  const favourites = ['books', 'games', 'movies'];

  const onShowFavsList = () => {
    showFavsList(true);
  };

  return (
    <div>
      <h1>4. favourite things list</h1>
      <button type="button" onClick={onShowFavsList}>
        show favourites
      </button>

      {favsList && (
        <ul className="item28-list">
          {favourites.map((item) => {
            return <li>{item}</li>;
          })}
        </ul>
      )}
    </div>
  );
}

export default Quiz4;
