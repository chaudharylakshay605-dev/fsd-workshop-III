// API routes for Create, Read, Update, Delete and Search operations.
const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

// CREATE: add a new student.
router.post('/', async (req, res) => {
  try {
    const { name, rollNumber, branch, marks } = req.body;
    const student = await Student.create({ name, rollNumber, branch, marks });
    res.status(201).json({ message: 'Student added successfully.', student });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This roll number already exists.' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Could not add student.' });
  }
});

// READ: get all students, or search by name/roll number using ?search=.
router.get('/', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { rollNumber: { $regex: search, $options: 'i' } }
          ]
        }
      : {};
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Could not fetch students.' });
  }
});

// UPDATE: edit a student using the MongoDB document ID.
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid student ID.' });
    }
    const { name, rollNumber, branch, marks } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, rollNumber, branch, marks },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student updated successfully.', student });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This roll number already exists.' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Could not update student.' });
  }
});

// DELETE: remove a student using the MongoDB document ID.
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid student ID.' });
    }
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete student.' });
  }
});

module.exports = router;
