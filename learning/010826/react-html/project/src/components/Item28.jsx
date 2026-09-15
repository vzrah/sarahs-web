import { useState } from 'react';
import './Item28.css';

const profiles = [
  {
    fullName: 'Alice Johnson',
    gender: 'Female',
    occupation: 'Web Developer',
    avatar:
      'https://t3.ftcdn.net/jpg/05/98/48/88/360_F_598488869_fiLUgajDxyaoxE9D3SuHMZfD56IjrBXe.jpg',
  },
  {
    fullName: 'Bob Smith',
    gender: 'Male',
    occupation: 'Graphic Designer',
    avatar:
      'https://sm.ign.com/ign_nordic/cover/a/avatar-gen/avatar-generations_prsz.jpg',
  },
  {
    fullName: 'Carol White',
    gender: 'Female',
    occupation: 'Project Manager',
    avatar:
      'https://t3.ftcdn.net/jpg/05/98/48/88/360_F_598488869_fiLUgajDxyaoxE9D3SuHMZfD56IjrBXe.jpg',
  },
  {
    fullName: 'Dave Brown',
    gender: 'Male',
    occupation: 'Software Engineer',
    avatar:
      'https://sm.ign.com/ign_nordic/cover/a/avatar-gen/avatar-generations_prsz.jpg',
  },
];

function Item28() {
  const [areProfilesVisible, setAreProfilesVisible] = useState(false);

  const onPrintProfilesClick = () => {
    setAreProfilesVisible(true);
  };

  return (
    <main className="item28-page">
      <section className="item28-container item28-shadow">
        <h2>List of Profiles</h2>
        <button
          className="item28-button"
          type="button"
          onClick={onPrintProfilesClick}
        >
          Print Profiles
        </button>
      </section>

      {areProfilesVisible && (
        <ul className="item28-list">
          {profiles.map((profile) => (
            <li
              className="item28-list-item item28-shadow"
              key={profile.fullName}
            >
              <img src={profile.avatar} alt={`${profile.fullName}'s avatar`} />
              <div className="item28-list-item-content">
                <div>
                  <span className="item28-bold">Name</span> {profile.fullName}
                </div>
                <div>
                  <span className="item28-bold">Gender</span> {profile.gender}
                </div>
                <div>
                  <span className="item28-bold">Occupation</span>{' '}
                  {profile.occupation}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default Item28;
