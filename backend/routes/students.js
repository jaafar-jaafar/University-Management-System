// students.js - Routes for managing students
// This file handles all student-related API endpoints

const express = require('express');
const router = express.Router();
const { readStudents, writeStudents } = require('../utils/fileDB');

// ==================== GET /students ====================
// Show all students (reads from file)
router.get('/', (req, res) => {
  try {
    // Read students from JSON file
    const students = readStudents();
    
    // Return the list with success status
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    // If something goes wrong (file error, etc.)
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve students',
      error: error.message
    });
  }
});

// ==================== POST /students ====================
// Add a new student (saves to file)
router.post('/', (req, res) => {
  try {
    // Get data from request body (req.body is undefined when no JSON is sent)
    const { id, firstName, lastName, email, active } = req.body ?? {};

    // ===== VALIDATION =====
    // Check that required fields are non-empty text
    if (typeof id !== 'string' || !id.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Student ID is required and must be text'
      });
    }

    if (typeof firstName !== 'string' || !firstName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'First name is required and must be text'
      });
    }

    if (typeof lastName !== 'string' || !lastName.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Last name is required and must be text'
      });
    }

    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Email is required and must be text'
      });
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Read existing students from file
    const students = readStudents();

    // Check if student ID already exists (no duplicates)
    const existingStudent = students.find(
      student => student.id.toLowerCase() === id.trim().toLowerCase()
    );

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: `Student with ID "${id}" already exists`
      });
    }

    // Check if email already exists
    const existingEmail = students.find(
      student => student.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: `Student with email "${email}" already exists`
      });
    }

    // ===== CREATE NEW STUDENT =====
    const newStudent = {
      id: id.trim(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      active: active !== undefined ? active : true,  // Default to active if not specified
      createdAt: new Date().toISOString()  // Timestamp when student was added
    };

    // Add new student to the array
    students.push(newStudent);

    // Save updated array back to file
    writeStudents(students);

    // Return success response with the created student
    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: newStudent
    });

  } catch (error) {
    // Handle any unexpected errors
    console.error('Error adding student:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add student',
      error: error.message
    });
  }
});

// Export the router to use it in server.js
module.exports = router;
