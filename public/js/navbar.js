(function () {
  const navHtml = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand" href="/html/index.html">CourseReg</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item"><a class="nav-link" href="/html/index.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="/html/courses-enhanced.html">📚 Courses</a></li>
            <li class="nav-item"><a class="nav-link" href="/html/instructors.html">👨‍🏫 Instructors</a></li>
            <li class="nav-item"><a class="nav-link" href="/html/categories.html">📂 Categories</a></li>
            <li class="nav-item"><a class="nav-link" href="/html/my-courses.html">My Courses</a></li>
            <li class="nav-item"><a class="nav-link" href="/html/dashboard.html">Dashboard</a></li>
          </ul>
          <div class="d-flex gap-2" id="authButtons">
            <a class="btn btn-outline-light btn-sm" href="/html/login.html">Login</a>
            <a class="btn btn-primary btn-sm" href="/html/signup.html">Signup</a>
          </div>
          <button class="btn btn-danger btn-sm hidden" id="logoutBtn">Logout</button>
        </div>
      </div>
    </nav>
  `;

  document.getElementById("navbar-placeholder").innerHTML = navHtml;

  $.get("/api/me", function (data) {
    if (data.isAuthenticated) {
      $("#authButtons").addClass("hidden");
      $("#logoutBtn").removeClass("hidden");
    }
  });

  $(document).on("click", "#logoutBtn", function () {
    $.get("/api/logout")
      .done(function () {
        window.location.href = "/html/login.html";
      })
      .fail(function () {
        alert("Logout failed.");
      });
  });
})();
