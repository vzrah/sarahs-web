import { useState } from 'react';
import './Item27.css';

function Item27() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    occupation: '',
    avatar: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const onFormSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="item27-page">
      {isSubmitted && (
        <div className="item27-card">
          <h2 className="item27-card-title">Profile Details</h2>
          <div className="item27-card-body">
            <div className="item27-column">
              <img
                className="item27-avatar"
                src={formData.avatar}
                alt={`${formData.firstName} ${formData.lastName}`}
              />
              <div>
                <p>
                  <span className="item27-label">Name:</span>{' '}
                  {formData.firstName} {formData.lastName}
                </p>
                <p>
                  <span className="item27-label">Age:</span> {formData.age}
                </p>
                <p>
                  <span className="item27-label">Occupation:</span>{' '}
                  {formData.occupation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <form className="item27-card" onSubmit={onFormSubmit}>
        <h2 className="item27-card-title">Enter and Submit Your Details</h2>
        <div className="item27-card-body">
          <div className="item27-column">
            <div>
              <label htmlFor="item27-first-name">First name</label>
              <input
                id="item27-first-name"
                x
                className="item27-form-input"
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={onInputChange}
                disabled={isSubmitted}
              />
            </div>
            <div>
              <label htmlFor="item27-last-name">Last name</label>
              <input
                id="item27-last-name"
                className="item27-form-input"
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={onInputChange}
                disabled={isSubmitted}
              />
            </div>
          </div>

          <div className="item27-column">
            <div>
              <label htmlFor="item27-age">Age</label>
              <input
                id="item27-age"
                className="item27-form-input"
                type="number"
                name="age"
                min="0"
                max="100"
                placeholder="Age"
                value={formData.age}
                onChange={onInputChange}
                disabled={isSubmitted}
              />
            </div>
            <div>
              <label htmlFor="item27-occupation">Occupation</label>
              <input
                id="item27-occupation"
                className="item27-form-input"
                type="text"
                name="occupation"
                placeholder="Occupation"
                value={formData.occupation}
                onChange={onInputChange}
                disabled={isSubmitted}
              />
            </div>
          </div>

          <div className="item27-column">
            <div>
              <label htmlFor="item27-avatar">Avatar URL</label>
              <input
                id="item27-avatar"
                className="item27-form-input"
                type="url"
                name="avatar"
                placeholder="https://..."
                value={formData.avatar}
                onChange={onInputChange}
                disabled={isSubmitted}
              />
            </div>
          </div>

          <button
            className="item27-submit-button"
            type="submit"
            disabled={isSubmitted}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default Item27;
