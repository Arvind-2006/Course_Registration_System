// AngularJS Category Application
var app = angular.module("categoryApp", []);

app.controller("categoryCtrl", function($scope, $http) {
  // Initialize variables
  $scope.categories = [];
  $scope.loading = false;
  $scope.isAdmin = false;
  $scope.searchText = "";
  $scope.expandedIndex = {};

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

  // Toggle category expansion
  $scope.toggleCategory = function(index) {
    $scope.expandedIndex[index] = !$scope.expandedIndex[index];
  };

  // Load categories from static JSON file using AJAX
  $scope.loadCategoriesFromJSON = function() {
    $scope.loading = true;
    
    $.ajax({
      url: "/data/categories.json",
      method: "GET",
      dataType: "json",
      success: function(data) {
        console.log("✅ Categories loaded from JSON:", data);
        $scope.$apply(function() {
          $scope.categories = data;
          $scope.loading = false;
        });
      },
      error: function(error) {
        console.error("❌ Error loading categories from JSON:", error);
        $scope.$apply(function() {
          $scope.loading = false;
          alert("Failed to load categories from JSON file.");
        });
      }
    });
  };

  // Load categories from Database API
  $scope.loadCategoriesFromAPI = function() {
    $scope.loading = true;
    
    $http.get("/api/categories")
      .then(function(response) {
        console.log("✅ Categories loaded from API:", response.data);
        $scope.categories = response.data.categories || [];
        $scope.loading = false;
      })
      .catch(function(error) {
        console.error("❌ Error loading categories from API:", error);
        $scope.loading = false;
        alert("Failed to load categories from database.");
      });
  };

  // Edit category (placeholder)
  $scope.editCategory = function(category) {
    alert("Edit functionality for: " + category.categoryName);
  };

  // Delete category
  $scope.deleteCategory = function(categoryId) {
    if (confirm("Are you sure you want to delete this category?")) {
      $.ajax({
        url: "/api/categories/" + categoryId,
        method: "DELETE",
        headers: { "X-Requested-With": "XMLHttpRequest" },
        success: function(response) {
          console.log("✅ Category deleted:", response);
          $scope.$apply(function() {
            $scope.categories = $scope.categories.filter(c => c.id !== categoryId);
          });
        },
        error: function(error) {
          console.error("❌ Delete failed:", error);
          alert("Failed to delete category.");
        }
      });
    }
  };

  // Initialize - Load categories on page load
  $scope.loadCategoriesFromJSON();
  checkAdmin();
});
