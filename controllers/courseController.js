const Course = require("../models/Course");

const getCourses = async (_req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json({ courses });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch courses." });
  }
};

const addCourse = async (req, res) => {
  try {
    const { title, description, instructor, duration } = req.body;

    if (!title || !description || !instructor || !duration) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const course = await Course.create({ title, description, instructor, duration });
    res.status(201).json({ message: "Course created.", course });
  } catch (error) {
    res.status(500).json({ message: "Failed to create course." });
  }
};

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, instructor, duration } = req.body;

    const course = await Course.findByIdAndUpdate(
      id,
      { title, description, instructor, duration },
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    res.status(200).json({ message: "Course updated.", course });
  } catch (error) {
    res.status(500).json({ message: "Failed to update course." });
  }
};

// const deleteCourse = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const course = await Course.findByIdAndDelete(id);

//     if (!course) {
//       return res.status(404).json({ message: "Course not found." });
//     }

//     res.status(200).json({ message: "Course deleted." });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to delete course." });
//   }
// };

const mongoose = require('mongoose');

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Check if ID is a valid MongoDB ObjectID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Course ID format for Database." });
    }

    const course = await Course.findByIdAndDelete(id);

    if (!course) {
      return res.status(404).json({ message: "Course not found in Database." });
    }

    res.status(200).json({ message: "Course deleted." });
  } catch (error) {
    console.error("Delete Error:", error); // This logs the actual error to your terminal
    res.status(500).json({ message: "Failed to delete course." });
  }
};

module.exports = { getCourses, addCourse, updateCourse, deleteCourse };
