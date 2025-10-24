import React, { useState } from 'react';
import './App.css';
import PersonaForm from './components/PersonaForm';
import PersonaCard from './components/PersonaCard';

function App() {
  const [persona, setPersona] = useState({
    name: '',
    age: '',
    role: '',
    goals: '',
    frustrations: '',
    imageUrl: '',
    quote: ''
  });

  const handlePersonaChange = (field, value) => {
    setPersona(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Persona Builder</h1>
        <p>Create detailed user personas with live preview</p>
      </header>
      
      <main className="App-main">
        <div className="form-container">
          <PersonaForm 
            persona={persona} 
            onPersonaChange={handlePersonaChange} 
          />
        </div>
        
        <div className="preview-container">
          <PersonaCard persona={persona} />
        </div>
      </main>
    </div>
  );
}

export default App;
