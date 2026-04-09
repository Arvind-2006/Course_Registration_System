const Category = require("../models/Category");

const getCategories = async (_req, res) => {
  try {
    const categories = await Category.find().populate("courses").sort({ createdAt: -1 });
    res.status(200).json({ categories });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories." });
  }
};

const addCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;

    if (!categoryName || !description) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const category = await Category.create({ categoryName, description, courses: [] });
    res.status(201).json({ message: "Category created.", category });
  } catch (error) {
    res.status(500).json({ message: "Failed to create category." });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, description } = req.body;

    const category = await Category.findByIdAndUpdate(
      id,
      { categoryName, description },
      { new: true, runValidators: true }
    ).populate("courses");

    if (!category) {
      return res.status(404).json({ message: "Category not found." });
    }

    res.status(200).json({ message: "Category updated.", category });
  } catch (error) {
    res.status(500).json({ message: "Failed to update category." });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({ message: "Category not found." });
    }

    res.status(200).json({ message: "Category deleted." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete category." });
  }
};

module.exports = { getCategories, addCategory, updateCategory, deleteCategory };
