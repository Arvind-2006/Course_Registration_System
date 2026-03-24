$("#signupForm").on("submit", function (e) {
  e.preventDefault();

  const name = $("#name").val().trim();
  const email = $("#email").val().trim();
  const password = $("#password").val();

  if (!name || !email || !password) {
    return showMessage("#msg", "All fields are required.", true);
  }

  if (password.length < 8) {
    return showMessage("#msg", "Password must be at least 8 characters.", true);
  }

  $.ajax({
    url: "/api/signup",
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify({ name, email, password })
  })
    .done(function (res) {
      showMessage("#msg", res.message);
      setTimeout(function () {
        window.location.href = "/html/login.html";
      }, 800);
    })
    .fail(function (xhr) {
      showMessage("#msg", xhr.responseJSON?.message || "Signup failed.", true);
    });
});
