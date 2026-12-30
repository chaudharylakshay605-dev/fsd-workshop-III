// Mongoose model: defines the structure of a student record.
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true,
    minlength: [2, 'Name must contain at least 2 characters'],
    maxlength: [60, 'Name cannot exceed 60 characters']
  },
  rollNumber: {
    type: String,
    required: [true, 'Roll number is required'],
    trim: true,
    unique: true
  },
  branch: {
    type: String,
    required: [true, 'Branch is required'],
    trim: true
  },
  marks: {
    type: Number,
    required: [true, 'Marks are required'],
    min: [0, 'Marks cannot be below 0'],
    max: [100, 'Marks cannot be above 100']
  }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
