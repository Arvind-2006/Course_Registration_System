// AngularJS Instructor Application
var app = angular.module("instructorApp", []);

app.controller("instructorCtrl", function($scope, $http) {
  // Initialize variables
  $scope.instructors = [];
  $scope.loading = false;
  $scope.isAdmin = false;
  $scope.searchText = "";
  $scope.filterExpertise = "";

  // Check if user is admin
  function checkAdmin() {
    $.ajax({
      url: "/api/auth/status",
      method: "GET",
      headers: { "X-Requested-With": "XMLHttpRequest" },
      success: function(data) {
        $scope.$apply(function() {
          $scope.isAdmin = data.role === "admin";
        });
      },
      error: function() {
        $scope.$apply(function() {
          $scope.isAdmin = false;
        });
      }
    });
  }

  // Load instructors from static JSON file using AJAX
  $scope.loadInstructorsFromJSON = function() {
    $scope.loading = true;
    
    $.ajax({
      url: "/data/instructors.json",
      method: "GET",
      dataType: "json",
      success: function(data) {
        console.log("✅ Instructors loaded from JSON:", data);
        $scope.$apply(function() {
          $scope.instructors = data;
          $scope.loading = false;
        });
      },
      error: function(error) {
        console.error("❌ Error loading instructors from JSON:", error);
        $scope.$apply(function() {
          $scope.loading = false;
          alert("Failed to load instructors from JSON file.");
        });
      }
    });
  };

  // Load instructors from Database API
  $scope.loadInstructorsFromAPI = function() {
    $scope.loading = true;
    
    $http.get("/api/instructors")
      .then(function(response) {
        console.log("✅ Instructors loaded from API:", response.data);
        $scope.instructors = response.data.instructors || [];
        $scope.loading = false;
      })
      .catch(function(error) {
        console.error("❌ Error loading instructors from API:", error);
        $scope.loading = false;
        alert("Failed to load instructors from database.");
      });
  };

  // Edit instructor (placeholder)
  $scope.editInstructor = function(instructor) {
    alert("Edit functionality for: " + instructor.name);
  };

  // Delete instructor
  $scope.deleteInstructor = function(instructorId) {
    if (confirm("Are you sure you want to delete this instructor?")) {
      $.ajax({
        url: "/api/instructors/" + instructorId,
        method: "DELETE",
        headers: { "X-Requested-With": "XMLHttpRequest" },
        success: function(response) {
          console.log("✅ Instructor deleted:", response);
          $scope.$apply(function() {
            $scope.instructors = $scope.instructors.filter(i => i.id !== instructorId);
          });
        },
        error: function(error) {
          console.error("❌ Delete failed:", error);
          alert("Failed to delete instructor.");
        }
      });
    }
  };

  // Initialize - Load instructors on page load
  $scope.loadInstructorsFromJSON();
  checkAdmin();
});
