const User = require("../models/User");
const Course = require("../models/Course");

const enrollCourse = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.session || !req.session.user) {
      return res.status(401).json({ message: "You must be logged in to enroll." });
    }

    const { courseId } = req.params;
    const userId = req.session.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: "User session expired. Please login again." });
    }

    if (user.enrolledCourses.includes(courseId)) {
      return res.status(409).json({ message: "You are already enrolled in this course." });
    }

    user.enrolledCourses.push(courseId);
    await user.save();

    res.status(200).json({ message: "Enrollment successful." });
  } catch (error) {
    console.error("Enrollment error:", error);
    res.status(500).json({ message: "Failed to enroll in course." });
  }
};

// New endpoint for JSON-based enrollment
const enrollJSONCourse = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.session || !req.session.user) {
      return res.status(401).json({ message: "You must be logged in to enroll." });
    }

    const { courseId, courseName } = req.body;
    const userId = req.session.user.id;

    if (!courseId || !courseName) {
      return res.status(400).json({ message: "Course ID and name are required." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: "User session expired. Please login again." });
    }

    // Create a reference note for JSON courses (since they're not in DB)
    const enrollmentRecord = `JSON_COURSE_${courseId}`;
    
    if (user.enrolledCourses.includes(enrollmentRecord)) {
      return res.status(409).json({ message: "You are already enrolled in this course." });
    }

    user.enrolledCourses.push(enrollmentRecord);
    await user.save();

    res.status(200).json({ message: `Successfully enrolled in ${courseName}` });
  } catch (error) {
    console.error("JSON enrollment error:", error);
    res.status(500).json({ message: "Failed to enroll in course." });
  }
};

const getMyCourses = async (req, res) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ message: "You must be logged in." });
    }

    const userId = req.session.user.id;
    const user = await User.findById(userId).populate("enrolledCourses");

    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    res.status(200).json({ courses: user.enrolledCourses });
  } catch (error) {
    console.error("Get courses error:", error);
    res.status(500).json({ message: "Failed to fetch enrolled courses." });
  }
};

module.exports = { enrollCourse, enrollJSONCourse, getMyCourses };
