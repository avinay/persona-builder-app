import React from 'react';

const PersonaForm = ({ persona, onPersonaChange }) => {
  const handleInputChange = (field, value) => {
    onPersonaChange(field, value);
  };

  return (
    <div className="persona-form">
      <h2>Persona Details</h2>
      
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={persona.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          placeholder="Enter persona name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">Age</label>
        <input
          type="number"
          id="age"
          value={persona.age}
          onChange={(e) => handleInputChange('age', e.target.value)}
          placeholder="Enter age"
          min="1"
          max="120"
        />
      </div>

      <div className="form-group">
        <label htmlFor="role">Role</label>
        <input
          type="text"
          id="role"
          value={persona.role}
          onChange={(e) => handleInputChange('role', e.target.value)}
          placeholder="e.g., Software Engineer, Marketing Manager"
        />
      </div>

      <div className="form-group">
        <label htmlFor="goals">Goals</label>
        <textarea
          id="goals"
          value={persona.goals}
          onChange={(e) => handleInputChange('goals', e.target.value)}
          placeholder="What are their main goals and objectives?"
          rows="4"
        />
      </div>

      <div className="form-group">
        <label htmlFor="frustrations">Frustrations</label>
        <textarea
          id="frustrations"
          value={persona.frustrations}
          onChange={(e) => handleInputChange('frustrations', e.target.value)}
          placeholder="What challenges and frustrations do they face?"
          rows="4"
        />
      </div>

      <div className="form-group">
        <label htmlFor="imageUrl">Image URL</label>
        <input
          type="url"
          id="imageUrl"
          value={persona.imageUrl}
          onChange={(e) => handleInputChange('imageUrl', e.target.value)}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="form-group">
        <label htmlFor="quote">Quote</label>
        <textarea
          id="quote"
          value={persona.quote}
          onChange={(e) => handleInputChange('quote', e.target.value)}
          placeholder="Add a memorable quote from this persona..."
          rows="3"
        />
      </div>
    </div>
  );
};

export default PersonaForm;
