requireAuthPage().then((user) => {
  if (!user) return;

  // Load all courses from JSON file
  $.ajax({
    url: "/data/courses.json",
    method: "GET",
    dataType: "json",
    success: function(allCourses) {
      // Fetch enrolled courses from API
      $.get("/api/my-courses")
        .done(function (data) {
          if (!data.courses.length) {
            return $("#myMsg").text("You have not enrolled in any courses yet.");
          }

          const colorClasses = ["course-color-1", "course-color-2", "course-color-3", "course-color-4", "course-color-5"];
          
          // Map enrolled course references to actual course data
          const enrolledCourses = data.courses.map(courseRef => {
            // Handle both formats: "JSON_COURSE_2" or direct objects
            let courseId;
            
            if (typeof courseRef === 'string' && courseRef.startsWith('JSON_COURSE_')) {
              // Extract ID from "JSON_COURSE_2" → 2
              courseId = parseInt(courseRef.replace('JSON_COURSE_', ''));
            } else if (typeof courseRef === 'object' && courseRef._id) {
              // Handle database objects (if any)
              return courseRef;
            }
            
            // Find matching course in allCourses
            return allCourses.find(c => c.id === courseId);
          }).filter(Boolean); // Remove undefined entries

          if (!enrolledCourses.length) {
            return $("#myMsg").html(
              '<div class="alert alert-info">📭 No course information available. <br><small>Try refreshing or enrolling again.</small></div>'
            );
          }

          const html = enrolledCourses
            .map((course, idx) => {
              const colorClass = colorClasses[idx % colorClasses.length];
              return `
                <div class="col-md-6 col-lg-4">
                  <div class="card p-3 h-100 shadow-sm ${colorClass}" style="border-left: 5px solid #007bff;">
                    <h5 class="card-title">${course.title || 'Course Title'}</h5>
                    <p class="card-text small-muted mb-2">
                      <strong>👨‍🏫 Instructor:</strong> ${course.instructor || 'N/A'}
                    </p>
                    <p class="card-text small-muted mb-2">
                      <strong>⏱️ Duration:</strong> ${course.duration || 'N/A'}
                    </p>
                    <p class="card-text small-muted mb-2">
                      <strong>📂 Category:</strong> <span class="badge bg-info">${course.category || 'N/A'}</span>
                    </p>
                    <p class="card-text">${course.description || 'No description available'}</p>
                    <div class="mt-auto">
                      <small class="text-muted">📊 ${course.students || 0} students enrolled</small>
                    </div>
                  </div>
                </div>
              `;
            })
            .join("");

          $("#myCourseList").html(html);
        })
        .fail(function (xhr) {
          $("#myMsg").html(
            '<div class="alert alert-danger">❌ ' + (xhr.responseJSON?.message || "Failed to load enrolled courses.") + '</div>'
          );
        });
    },
    error: function() {
      $("#myMsg").html(
        '<div class="alert alert-danger">❌ Failed to load course data. Please refresh the page.</div>'
      );
    }
  });
});
