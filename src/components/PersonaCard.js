import React, { useState, useRef } from 'react';
import { generatePersonaPDF, generateSimplePersonaPDF } from '../utils/pdfGenerator';

const PersonaCard = ({ persona }) => {
  const [imageError, setImageError] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const personaCardRef = useRef(null);
  const hasContent = persona.name || persona.age || persona.role || persona.goals || persona.frustrations;

  const generateInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRandomColor = (name) => {
    const colors = [
      '#667eea', '#764ba2', '#f093fb', '#f5576c', 
      '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
      '#ffecd2', '#fcb69f', '#a8edea', '#fed6e3'
    ];
    if (!name) return colors[0];
    const hash = name.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    return colors[Math.abs(hash) % colors.length];
  };

  const handleDownloadPDF = async () => {
    if (!hasContent) {
      alert('Please fill out some persona details before downloading.');
      return;
    }

    setIsGeneratingPDF(true);
    
    try {
      // Try to generate PDF from the card element first
      const result = await generatePersonaPDF(personaCardRef, persona);
      
      if (!result.success) {
        // Fallback to simple PDF generation
        console.log('Falling back to simple PDF generation');
        generateSimplePersonaPDF(persona);
      }
    } catch (error) {
      console.error('PDF generation failed:', error);
      // Fallback to simple PDF generation
      generateSimplePersonaPDF(persona);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="persona-card">
      <h2>Live Preview</h2>
      
      {!hasContent ? (
        <div className="empty-state">
          <p>Start filling out the form to see your persona preview here!</p>
        </div>
      ) : (
        <div className="card-content" ref={personaCardRef}>
          {/* Header with gradient background */}
          <div className="persona-header-gradient">
            <div className="persona-image">
              {persona.imageUrl && !imageError ? (
                <img 
                  src={persona.imageUrl} 
                  alt={persona.name || 'Persona'} 
                  onError={() => setImageError(true)}
                />
              ) : (
                <div 
                  className="image-placeholder"
                  style={{ backgroundColor: getRandomColor(persona.name) }}
                >
                  {generateInitials(persona.name)}
                </div>
              )}
            </div>
            <div className="persona-info">
              <h3 className="persona-name">
                {persona.name || 'Enter a name'}
              </h3>
              <p className="persona-details">
                {persona.age ? `${persona.age} years old` : '-- years old'} • {persona.role || 'Role not specified'}
              </p>
            </div>
          </div>

          {/* Content sections */}
          <div className="persona-content">
            {persona.goals && (
              <div className="persona-section">
                <div className="section-header">
                  <span className="section-icon">🎯</span>
                  <h4>Goals</h4>
                </div>
                <p>{persona.goals}</p>
              </div>
            )}

            {persona.frustrations && (
              <div className="persona-section">
                <div className="section-header">
                  <span className="section-icon">😤</span>
                  <h4>Frustrations</h4>
                </div>
                <p>{persona.frustrations}</p>
              </div>
            )}

            {persona.quote && (
              <div className="quote-section">
                <div className="quote-content">
                  <span className="quote-marks">"</span>
                  <p>{persona.quote}</p>
                </div>
              </div>
            )}
          </div>

          {/* Download Button */}
          <div className="download-section">
            <button 
              className="download-btn"
              onClick={handleDownloadPDF}
              disabled={isGeneratingPDF || !hasContent}
            >
              {isGeneratingPDF ? (
                <>
                  <span className="spinner"></span>
                  Generating PDF...
                </>
              ) : (
                <>
                  📄 Download PDF
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonaCard;
