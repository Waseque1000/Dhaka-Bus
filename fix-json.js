const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'lib/bus-data.js');

try {
  // Read the current JS content
  let content = fs.readFileSync(filePath, 'utf8');
  
  // If it starts with '[', it's an array expression, we can evaluate it
  // We'll wrap it in parens so eval treats it as an expression
  if (content.trim().startsWith('[')) {
    const data = eval('(' + content + ')');
    
    // Convert to valid JSON string
    const jsonString = JSON.stringify(data, null, 2);
    
    // Write back to the file as valid JSON
    fs.writeFileSync(filePath, jsonString);
    console.log('Successfully converted lib/bus-data.js to valid JSON format.');
  } else {
    console.log('File does not start with an array bracket.');
  }
} catch (error) {
  console.error('Error converting to JSON:', error);
}
