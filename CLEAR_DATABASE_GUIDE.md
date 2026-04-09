# 🗑️ How to Clear Database Courses

Since you're now using JSON courses exclusively, here are the methods to clear all courses from MongoDB:

## **Method 1: Using MongoDB Compass (GUI) - EASIEST**

1. Open **MongoDB Compass**
2. Connect to your database (`mongodb://127.0.0.1:27017`)
3. Navigate to `course_registration_system` database
4. Find `courses` collection
5. Right-click on `courses` → **Delete All Documents**
6. Confirm deletion
7. ✅ Done!

---

## **Method 2: Using Node.js Script (Recommended)**

Create a file called `clear-courses.js` in your project root:

```javascript
const mongoose = require("mongoose");
require("dotenv").config();

const Course = require("./models/Course");
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course_registration_system";

(async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(mongoUri);
    
    console.log("🗑️  Deleting all courses...");
    const result = await Course.deleteMany({});
    
    console.log(`✅ Successfully deleted ${result.deletedCount} courses`);
    
    console.log("📊 Remaining courses: ", await Course.countDocuments());
    
    await mongoose.disconnect();
    console.log("✅ Done!");
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
})();
```

Then run:
```bash
node clear-courses.js
```

---

## **Method 3: Using MongoDB Shell Commands**

1. Open terminal/command prompt
2. Connect to MongoDB:
```bash
mongosh mongodb://127.0.0.1:27017/course_registration_system
```

3. Run delete command:
```bash
db.courses.deleteMany({})
```

4. Verify deletion:
```bash
db.courses.countDocuments()
```

Expected output: `0`

---

## **Method 4: Connect to MongoDB and Clear via Node REPL**

In your terminal:

```bash
node
```

Then copy-paste this:

```javascript
const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/course_registration_system").then(() => {
  require("./models/Course").deleteMany({}).then(result => {
    console.log("Deleted:", result.deletedCount, "courses");
    process.exit();
  });
});
```

---

## **Verify Courses are Deleted**

After deletion, you can verify by:

1. **Check API Response:**
   - Start your server: `npm run dev`
   - Visit: `http://localhost:3000/api/courses`
   - Should return empty array: `{ "courses": [] }`

2. **Check in MongoDB Compass:**
   - courses collection should be empty

---

## ✅ After Clearing Database

Your system will now:
1. ✅ Load all courses from `/public/data/courses.json` (12 courses)
2. ✅ Enrollment uses JSON courses
3. ✅ Database students can still export their enrollments to DB if needed
4. ✅ All authentication still works perfectly

---

## 📝 Next Steps

1. **Clear database** using one of the methods above
2. **Test enrollment** by logging in and enrolling in courses
3. **Check Database** courses should be empty
4. **Use Enhanced Courses Page** for all course browsing

---

## 🔄 If You Want to Re-add Courses to Database

To migrate JSON courses to database:

```javascript
const fs = require("fs");
const Course = require("./models/Course");

const coursesData = JSON.parse(fs.readFileSync("./public/data/courses.json", "utf8"));

Course.insertMany(coursesData.map(c => ({
  title: c.title,
  description: c.description,
  instructor: c.instructor,
  duration: c.duration
})), (err) => {
  if (err) console.error("Error:", err);
  else console.log("✅ Courses added to database");
});
```

But for now, stick with JSON! 📄✅

