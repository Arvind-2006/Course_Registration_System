var app = angular.module("courseApp", []);

app.controller("courseCtrl", function($scope, $http) {
  // Initialize variables
  $scope.courses = [];
  $scope.loading = false;
  $scope.isAdmin = false;
  $scope.isLoggedIn = false;
  $scope.searchText = "";
  $scope.filterCategory = "";

  function checkAuthStatus() {
  $.ajax({
    url: "/api/me",
    method: "GET",
    headers: { "X-Requested-With": "XMLHttpRequest" },
    success: function(data) {
      $scope.$apply(function() {
        // Corrected mapping:
        $scope.isLoggedIn = data.isAuthenticated === true;
        
        // Access role through the user object
        if (data.user && data.user.role === "admin") {
          $scope.isAdmin = true;
        } else {
          $scope.isAdmin = false;
        }
        
        console.log("Auth Check:", { loggedIn: $scope.isLoggedIn, admin: $scope.isAdmin });
      });
    },
    error: function() {
      $scope.$apply(function() {
        $scope.isLoggedIn = false;
        $scope.isAdmin = false;
      });
    }
  });
}

  $scope.loadCoursesFromJSON = function() {
    $scope.loading = true;
    
    $.ajax({
      url: "/data/courses.json",
      method: "GET",
      dataType: "json",
      success: function(data) {
        console.log("✅ Courses loaded from JSON:", data);
        $scope.$apply(function() {
          $scope.courses = data;
          $scope.loading = false;
        });
      },
      error: function(error) {
        console.error("❌ Error loading courses from JSON:", error);
        $scope.$apply(function() {
          $scope.loading = false;
          alert("Failed to load courses from JSON file.");
        });
      }
    });
  };

  $scope.loadCoursesFromAPI = function() {
    $scope.loading = true;
    
    $http.get("/api/courses")
      .then(function(response) {
        console.log("✅ Courses loaded from API:", response.data);
        $scope.courses = response.data.courses || [];
        $scope.loading = false;
      })
      .catch(function(error) {
        console.error("❌ Error loading courses from API:", error);
        $scope.loading = false;
        alert("Failed to load courses from database.");
      });
  };

  // Enroll in course
  $scope.enrollCourse = function(course) {
    // Check if user is logged in first
    if (!$scope.isLoggedIn) {
      alert("⚠️ You must log in first to enroll in courses!\n\nPlease sign in or create an account.");
      window.location.href = "/html/login.html";
      return;
    }

    const courseTitle = course.title || course.name;
    
    const enrollData = {
      courseId: course.id,
      courseName: courseTitle
    };

    $.ajax({
      url: "/api/enroll-json",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(enrollData),
      headers: { "X-Requested-With": "XMLHttpRequest" },
      success: function(response) {
        console.log("✅ Enrollment successful:", response);
        alert("🎉 Successfully enrolled in " + courseTitle);
      },
      error: function(error){
        console.error("❌ Enrollment failed:", error);
        const errorMsg = error.responseJSON?.message || "Enrollment failed";
        
        if (error.status === 401){
          alert("⚠️ Your session has expired. Please log in again.");
          window.location.href = "/html/login.html";
        } else if(error.status === 409){
          alert("ℹ️ You are already enrolled in this course!");
        } else {
          alert("❌ " + errorMsg);
        }
      }
    });
  };

  // Delete course (Admin only)
  $scope.deleteCourse = function(courseId) {
    if (!$scope.isAdmin) {
      alert("❌ Only admins can delete courses.");
      return;
    }

    if (confirm("Are you sure you want to delete this course?")) {
      $.ajax({
        url: "/api/courses/" + courseId,
        method: "DELETE",
        headers: { "X-Requested-With": "XMLHttpRequest" },
        success: function(response) {
          console.log("✅ Course deleted:", response);
          $scope.$apply(function() {
            $scope.courses = $scope.courses.filter(c => c.id !== courseId);
          });
        },
        error: function(error) {
          console.error("❌ Delete failed:", error);
          alert("Failed to delete course.");
        }
      });
    }
  };

  // Initialize - Load courses on page load
  checkAuthStatus();
 $scope.loadCoursesFromAPI();
});
