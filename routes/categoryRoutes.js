const express = require("express");
const { getCategories, addCategory, updateCategory, deleteCategory } = require("../controllers/categoryController");
const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getCategories);
router.post("/", isAuthenticated, isAdmin, addCategory);
router.put("/:id", isAuthenticated, isAdmin, updateCategory);
router.delete("/:id", isAuthenticated, isAdmin, deleteCategory);

module.exports = router;
