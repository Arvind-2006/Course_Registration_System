require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");

const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course_registration_system";

async function clearCourses() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(mongoUri);
    
    console.log("📊 Current courses count:", await Course.countDocuments());
    
    console.log("🗑️  Deleting all courses...");
    const result = await Course.deleteMany({});
    
    console.log(`✅ Successfully deleted ${result.deletedCount} courses`);
    console.log("📊 Remaining courses:", await Course.countDocuments());
    
    console.log("\n✅ All database courses cleared!");
    console.log("📄 Courses will now load from /public/data/courses.json (12 courses)");
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

clearCourses();
