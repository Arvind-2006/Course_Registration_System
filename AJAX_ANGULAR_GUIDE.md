# 🛠️ Developer Quick Reference - AJAX & AngularJS Guide

## 📚 AJAX Examples in This Project

### Example 1: Load JSON Data with jQuery
```javascript
$.ajax({
  url: "/data/courses.json",      // URL to fetch
  method: "GET",                   // HTTP method
  dataType: "json",                // Expected data type
  success: function(data) {
    console.log("Success:", data);
    // Handle success - update UI
  },
  error: function(error) {
    console.error("Error:", error);
    // Handle error
  }
});
```

### Example 2: Load from API with AngularJS $http
```javascript
$http.get("/api/courses")
  .then(function(response) {
    console.log("Data loaded:", response.data);
    // Handle response data
  })
  .catch(function(error) {
    console.error("Error:", error);
    // Handle error
  });
```

### Example 3: POST Request (Create)
```javascript
$.ajax({
  url: "/api/courses",
  method: "POST",
  contentType: "application/json",
  data: JSON.stringify({
    title: "New Course",
    description: "Description",
    instructor: "John Doe",
    duration: "6 weeks"
  }),
  success: function(response) {
    console.log("Course created:", response);
  }
});
```

### Example 4: DELETE Request
```javascript
$.ajax({
  url: "/api/courses/" + courseId,
  method: "DELETE",
  success: function(response) {
    console.log("Course deleted:", response);
  }
});
```

---

## 🅰️ AngularJS Directives Usage

### 1. ng-app (Initialize)
```html
<html ng-app="courseApp">
  <!-- Your app -->
</html>
```

### 2. ng-controller (Bind Controller)
```html
<body ng-controller="courseCtrl">
  <!-- Controller logic available -->
</body>
```

### 3. ng-repeat (Loop)
```html
<div ng-repeat="course in courses">
  {{ course.title }} - {{ course.instructor }}
</div>
```

### 4. ng-model (Two-way Binding)
```html
<input type="text" ng-model="searchText" />
<p>You typed: {{ searchText }}</p>
```

### 5. ng-click (Handle Click)
```html
<button ng-click="enrollCourse(course)">Enroll</button>
```

### 6. ng-show / ng-hide (Conditional Display)
```html
<div ng-show="loading">Loading...</div>
<div ng-show="!loading">Data loaded</div>
```

### 7. ng-filter (Filter Data)
```html
<div ng-repeat="course in courses | filter:searchText">
  {{ course.title }}
</div>
```

### 8. Data Interpolation
```html
<h1>{{ course.title }}</h1>
<p>{{ course.description }}</p>
```

---

## 🎯 AngularJS Controller Structure

```javascript
// Create module
var app = angular.module("courseApp", []);

// Create controller
app.controller("courseCtrl", function($scope, $http) {
  
  // Initialize data
  $scope.courses = [];
  
  // Initialize function
  $scope.loadCourses = function() {
    $http.get("/api/courses")
      .then(function(response) {
        $scope.courses = response.data.courses;
      });
  };
  
  // Load on start
  $scope.loadCourses();
});
```

---

## 🔗 New API Endpoints Reference

### Courses
- `GET /api/courses` - List all courses
- `POST /api/courses` - Create course (admin)
- `PUT /api/courses/:id` - Update course (admin)
- `DELETE /api/courses/:id` - Delete course (admin)

### Instructors (NEW)
- `GET /api/instructors` - List all instructors
- `POST /api/instructors` - Create instructor (admin)
- `PUT /api/instructors/:id` - Update instructor (admin)
- `DELETE /api/instructors/:id` - Delete instructor (admin)

### Categories (NEW)
- `GET /api/categories` - List all categories
- `POST /api/categories` - Create category (admin)
- `PUT /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

---

## 📍 Static JSON Files Location

All JSON files are in `/public/data/`:

1. **courses.json** - Array of course objects
2. **instructors.json** - Array of instructor objects
3. **categories.json** - Array of category objects

Access via: `$.ajax({ url: "/data/courses.json" })`

---

## 🧪 Testing AJAX Calls

### Browser DevTools Method:
1. Open DevTools (F12)
2. Go to **Network** tab
3. Click refresh buttons on pages
4. Watch AJAX requests appear
5. Click request to see details

### Console Method:
1. Open DevTools > Console
2. Type AJAX calls manually:
```javascript
$.ajax({
  url: "/data/courses.json",
  success: function(data) { console.log(data); }
});
```

---

## 🐛 Debugging Tips

### Check Console Logs
```javascript
console.log("Data:", data);        // Log objects
console.error("Error:", error);    // Log errors
```

### Use Browser DevTools
- Network tab: See AJAX requests
- Console tab: See errors and logs
- Sources tab: Debug with breakpoints

### Check Response Format
Ensure API returns JSON:
```javascript
// Good
{ "courses": [...] }

// Use in controller
$scope.courses = response.data.courses;
```

---

## 🔄 Data Binding Example

```html
<!-- User types in input -->
<input ng-model="searchText" placeholder="Search..."/>

<!-- Data updates in real-time -->
<div ng-repeat="item in items | filter:searchText">
  {{ item.name }}
</div>
```

When user types "Web", only items with "Web" in name show.

---

## ⚡ Quick Start for New Feature

1. **Create HTML page** with `ng-app` and `ng-controller`
2. **Create AngularJS controller** with logic
3. **Add AJAX calls** in controller functions
4. **Bind UI** with ng-directives
5. **Test** in browser

---

## 📞 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| ng-repeat not working | Check module/controller binding |
| AJAX not returning data | Check URL and CORS headers |
| Filter not working | Ensure ng-model is bound correctly |
| Page looks blank | Check browser console for errors |
| Data not updating | Verify $scope.$apply() after AJAX |

---

**Last Updated**: April 2026
**Version**: 2.0 (Enhanced with AJAX & AngularJS)
