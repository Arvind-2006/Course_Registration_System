const renderCourseCard = (course, isLoggedIn, isAdmin, colorClass) => {
  const adminButtons = isAdmin
    ? `<div class="d-flex gap-2 mt-2">
         <button class="btn btn-sm btn-warning edit-course" data-id="${course._id}">Edit</button>
         <button class="btn btn-sm btn-danger delete-course" data-id="${course._id}">Delete</button>
       </div>`
    : "";

  const enrollBtn = isLoggedIn
    ? `<button class="btn btn-sm btn-success mt-2 enroll-course" data-id="${course._id}">Enroll</button>`
    : `<a class="btn btn-sm btn-outline-primary mt-2" href="/html/login.html">Login to Enroll</a>`;

  return `
    <div class="col-md-6 col-lg-4">
      <div class="card p-3 h-100 ${colorClass}">
        <h5>${course.title}</h5>
        <p class="small-muted mb-1"><strong>Instructor:</strong> ${course.instructor}</p>
        <p class="small-muted mb-1"><strong>Duration:</strong> ${course.duration}</p>
        <p>${course.description}</p>
        ${enrollBtn}
        ${adminButtons}
      </div>
    </div>
  `;
};

let currentUser = null;

const loadCourses = () => {
  $.get("/api/courses")
    .done(function (data) {
      const isLoggedIn = Boolean(currentUser);
      const isAdmin = currentUser?.role === "admin";

      if (!data.courses.length) {
        return $("#courseList").html("<p class='small-muted'>No courses found.</p>");
      }

      const colorClasses = ["course-color-1", "course-color-2", "course-color-3", "course-color-4", "course-color-5"];
      const html = data.courses
        .map((course, idx) => {
          const colorClass = colorClasses[idx % colorClasses.length];
          return renderCourseCard(course, isLoggedIn, isAdmin, colorClass);
        })
        .join("");

      $("#courseList").html(html);
    })
    .fail(function () {
      $("#courseList").html("<p class='text-danger'>Failed to load courses.</p>");
    });
};

$.get("/api/me").done(function (data) {
  if (data.isAuthenticated) {
    currentUser = data.user;
    if (currentUser.role === "admin") {
      $("#adminCourseFormWrap").removeClass("hidden");
    }
  }
  loadCourses();
});


$("#addCourseForm").on("submit", function (e) {
  e.preventDefault();

  const payload = {
    title: $("#title").val().trim(),
    description: $("#description").val().trim(),
    instructor: $("#instructor").val().trim(),
    duration: $("#duration").val().trim()
  };

  $.ajax({
    url: "/api/courses",
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify(payload)
  })
    .done(function (res) {
      showMessage("#courseMsg", res.message);
      $("#addCourseForm")[0].reset();
      loadCourses();
    })
    .fail(function (xhr) {
      showMessage("#courseMsg", xhr.responseJSON?.message || "Add course failed.", true);
    });
});

$(document).on("click", ".enroll-course", function () {
  const courseId = $(this).data("id");
  $.post(`/api/enroll/${courseId}`)
    .done(function (res) {
      alert(res.message);
    })
    .fail(function (xhr) {
      alert(xhr.responseJSON?.message || "Enrollment failed.");
    });
});

$(document).on("click", ".delete-course", function () {
  const courseId = $(this).data("id");

  $.ajax({
    url: `/api/courses/${courseId}`,
    method: "DELETE"
  })
    .done(function (res) {
      alert(res.message);
      loadCourses();
    })
    .fail(function (xhr) {
      alert(xhr.responseJSON?.message || "Delete failed.");
    });
});

$(document).on("click", ".edit-course", function () {
  const courseId = $(this).data("id");
  const title = prompt("New title:");
  const description = prompt("New description:");
  const instructor = prompt("New instructor:");
  const duration = prompt("New duration:");

  if (!title || !description || !instructor || !duration) {
    return alert("All values are required for update.");
  }

  $.ajax({
    url: `/api/courses/${courseId}`,
    method: "PUT",
    contentType: "application/json",
    data: JSON.stringify({ title, description, instructor, duration })
  })
    .done(function (res) {
      alert(res.message);
      loadCourses();
    })
    .fail(function (xhr) {
      alert(xhr.responseJSON?.message || "Update failed.");
    });
});
