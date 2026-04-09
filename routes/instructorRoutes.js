const express = require("express");
const { getInstructors, addInstructor, updateInstructor, deleteInstructor } = require("../controllers/instructorController");
const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getInstructors);
router.post("/", isAuthenticated, isAdmin, addInstructor);
router.put("/:id", isAuthenticated, isAdmin, updateInstructor);
router.delete("/:id", isAuthenticated, isAdmin, deleteInstructor);

module.exports = router;
