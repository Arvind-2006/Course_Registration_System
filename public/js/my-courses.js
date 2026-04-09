requireAuthPage().then((user) => {
  if (!user) return;

  $.get("/api/my-courses")
    .done(function (data) {
      if (!data.courses.length) {
        return $("#myMsg").text("You have not enrolled in any courses yet.");
      }

      const colorClasses = ["course-color-1", "course-color-2", "course-color-3", "course-color-4", "course-color-5"];
      const html = data.courses
        .map(
          (course, idx) => {
            const colorClass = colorClasses[idx % colorClasses.length];
            return `
              <div class="col-md-6 col-lg-4">
                <div class="card p-3 h-100 ${colorClass}">
                  <h5>${course.title}</h5>
                  <p class="small-muted mb-1"><strong>Instructor:</strong> ${course.instructor}</p>
                  <p class="small-muted mb-1"><strong>Duration:</strong> ${course.duration}</p>
                  <p>${course.description}</p>
                </div>
              </div>
            `;
          }
        )
        .join("");

      $("#myCourseList").html(html);
    })
    .fail(function (xhr) {
      $("#myMsg").text(xhr.responseJSON?.message || "Failed to load enrolled courses.");
    });
});
