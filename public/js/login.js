$("#loginForm").on("submit", function (e) {
  e.preventDefault();

  const email = $("#email").val().trim();
  const password = $("#password").val();

  if (!email || !password) {
    return showMessage("#msg", "Email and password are required.", true);
  }

  $.ajax({
    url: "/api/login",
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify({ email, password })
  })
    .done(function (res) {
      showMessage("#msg", res.message);
      setTimeout(function () {
        window.location.href = "/html/dashboard.html";
      }, 500);
    })
    .fail(function (xhr) {
      showMessage("#msg", xhr.responseJSON?.message || "Login failed.", true);
    });
});
