const User = require("../models/User");
const Course = require("../models/Course");

const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.session.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (user.enrolledCourses.includes(courseId)) {
      return res.status(409).json({ message: "You are already enrolled in this course." });
    }

    user.enrolledCourses.push(courseId);
    await user.save();

    res.status(200).json({ message: "Enrollment successful." });
  } catch (error) {
    res.status(500).json({ message: "Failed to enroll in course." });
  }
};

const getMyCourses = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const user = await User.findById(userId).populate("enrolledCourses");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({ courses: user.enrolledCourses });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch enrolled courses." });
  }
};

module.exports = { enrollCourse, getMyCourses };
