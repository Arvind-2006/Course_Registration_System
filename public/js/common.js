const showMessage = (selector, message, isError = false) => {
  const el = $(selector);
  el.text(message);
  el.removeClass("text-danger text-success");
  el.addClass(isError ? "text-danger" : "text-success");
};

const requireAuthPage = () => {
  return $.get("/api/me").then((data) => {
    if (!data.isAuthenticated) {
      window.location.href = "/html/login.html";
      return false;
    }
    return data.user;
  });
};
