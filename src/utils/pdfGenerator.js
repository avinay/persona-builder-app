import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePersonaPDF = async (personaCardRef, persona) => {
  try {
    // Get the persona card element
    const element = personaCardRef.current;
    if (!element) {
      throw new Error('Persona card element not found');
    }

    // Create canvas from the persona card
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: element.offsetWidth,
      height: element.offsetHeight
    });

    // Calculate PDF dimensions
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    let position = 0;

    // Add image to PDF
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add new pages if content is longer than one page
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Generate filename
    const filename = persona.name 
      ? `persona-${persona.name.toLowerCase().replace(/\s+/g, '-')}.pdf`
      : 'persona.pdf';

    // Save the PDF
    pdf.save(filename);
    
    return { success: true, filename };
  } catch (error) {
    console.error('Error generating PDF:', error);
    return { success: false, error: error.message };
  }
};

export const generateSimplePersonaPDF = (persona) => {
  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Set up fonts and colors
    pdf.setFont('helvetica');
    
    // Add title
    pdf.setFontSize(24);
    pdf.setTextColor(102, 126, 234); // Purple color
    pdf.text('Persona Profile', 20, 30);
    
    // Add a line
    pdf.setDrawColor(102, 126, 234);
    pdf.setLineWidth(0.5);
    pdf.line(20, 35, 190, 35);
    
    // Add persona name
    if (persona.name) {
      pdf.setFontSize(20);
      pdf.setTextColor(0, 0, 0);
      pdf.text(persona.name, 20, 50);
    }
    
    // Add persona details
    let yPosition = 60;
    pdf.setFontSize(12);
    
    if (persona.age || persona.role) {
      const details = [];
      if (persona.age) details.push(`${persona.age} years old`);
      if (persona.role) details.push(persona.role);
      pdf.text(details.join(' • '), 20, yPosition);
      yPosition += 15;
    }
    
    // Add goals section
    if (persona.goals) {
      pdf.setFontSize(14);
      pdf.setTextColor(102, 126, 234);
      pdf.text('Goals', 20, yPosition);
      yPosition += 10;
      
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      const goalsText = pdf.splitTextToSize(persona.goals, 170);
      pdf.text(goalsText, 20, yPosition);
      yPosition += goalsText.length * 5 + 10;
    }
    
    // Add frustrations section
    if (persona.frustrations) {
      pdf.setFontSize(14);
      pdf.setTextColor(102, 126, 234);
      pdf.text('Frustrations', 20, yPosition);
      yPosition += 10;
      
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      const frustrationsText = pdf.splitTextToSize(persona.frustrations, 170);
      pdf.text(frustrationsText, 20, yPosition);
      yPosition += frustrationsText.length * 5 + 10;
    }
    
    // Add quote section
    if (persona.quote) {
      pdf.setFontSize(14);
      pdf.setTextColor(102, 126, 234);
      pdf.text('Quote', 20, yPosition);
      yPosition += 10;
      
      // Add quote box
      pdf.setDrawColor(102, 126, 234);
      pdf.setFillColor(247, 250, 252);
      pdf.roundedRect(20, yPosition - 5, 170, 20, 3, 3, 'FD');
      
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'italic');
      const quoteText = pdf.splitTextToSize(`"${persona.quote}"`, 160);
      pdf.text(quoteText, 30, yPosition + 5);
    }
    
    // Generate filename
    const filename = persona.name 
      ? `persona-${persona.name.toLowerCase().replace(/\s+/g, '-')}.pdf`
      : 'persona.pdf';
    
    // Save the PDF
    pdf.save(filename);
    
    return { success: true, filename };
  } catch (error) {
    console.error('Error generating PDF:', error);
    return { success: false, error: error.message };
  }
};
