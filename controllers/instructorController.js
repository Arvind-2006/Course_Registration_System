const Instructor = require("../models/Instructor");

const getInstructors = async (_req, res) => {
  try {
    const instructors = await Instructor.find().populate("coursesAssigned").sort({ createdAt: -1 });
    res.status(200).json({ instructors });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch instructors." });
  }
};

const addInstructor = async (req, res) => {
  try {
    const { name, email, expertise } = req.body;

    if (!name || !email || !expertise) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const instructor = await Instructor.create({ name, email, expertise, coursesAssigned: [] });
    res.status(201).json({ message: "Instructor created.", instructor });
  } catch (error) {
    res.status(500).json({ message: "Failed to create instructor." });
  }
};

const updateInstructor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, expertise } = req.body;

    const instructor = await Instructor.findByIdAndUpdate(
      id,
      { name, email, expertise },
      { new: true, runValidators: true }
    ).populate("coursesAssigned");

    if (!instructor) {
      return res.status(404).json({ message: "Instructor not found." });
    }

    res.status(200).json({ message: "Instructor updated.", instructor });
  } catch (error) {
    res.status(500).json({ message: "Failed to update instructor." });
  }
};

const deleteInstructor = async (req, res) => {
  try {
    const { id } = req.params;
    const instructor = await Instructor.findByIdAndDelete(id);

    if (!instructor) {
      return res.status(404).json({ message: "Instructor not found." });
    }

    res.status(200).json({ message: "Instructor deleted." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete instructor." });
  }
};

module.exports = { getInstructors, addInstructor, updateInstructor, deleteInstructor };
