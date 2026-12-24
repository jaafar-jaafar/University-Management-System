// fileDB.js - Helper functions for reading/writing student data to JSON file
// This replaces a real database for now - simple and beginner-friendly

const fs = require('fs');  // Built-in Node.js module for file operations
const path = require('path');  // Built-in module for handling file paths

// Define where our data file lives
const DATA_DIR = path.join(__dirname, '..', 'data');
const STUDENTS_FILE = path.join(DATA_DIR, 'students.json');

/**
 * readStudents()
 * Reads the students.json file and returns an array of students
 * If file doesn't exist, creates it with an empty array
 */
function readStudents() {
  try {
    // Check if data directory exists, if not create it
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    // Check if students.json exists
    if (!fs.existsSync(STUDENTS_FILE)) {
      // File doesn't exist, create it with empty array
      fs.writeFileSync(STUDENTS_FILE, '[]', 'utf8');
      return [];
    }

    // Read the file content
    const fileContent = fs.readFileSync(STUDENTS_FILE, 'utf8');
    
    // Parse JSON string to JavaScript array
    const students = JSON.parse(fileContent);
    
    return students;
  } catch (error) {
    // If JSON is corrupted or unreadable
    console.error('Error reading students file:', error.message);
    throw new Error('Failed to read student data. File may be corrupted.');
  }
}

/**
 * writeStudents(students)
 * Writes the students array back to the JSON file
 * Formats it nicely with 2-space indentation for readability
 */
function writeStudents(students) {
  try {
    // Make sure data directory exists
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    // Convert JavaScript array to JSON string with pretty formatting
    const jsonContent = JSON.stringify(students, null, 2);
    
    // Write to file
    fs.writeFileSync(STUDENTS_FILE, jsonContent, 'utf8');
    
    return true;
  } catch (error) {
    console.error('Error writing students file:', error.message);
    throw new Error('Failed to save student data.');
  }
}

// Export both functions so other files can use them
module.exports = {
  readStudents,
  writeStudents
};
