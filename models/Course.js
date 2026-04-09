const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    instructor: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    instructorId: { type: mongoose.Schema.Types.ObjectId, ref: "Instructor" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
