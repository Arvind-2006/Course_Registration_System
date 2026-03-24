requireAuthPage().then((user) => {
  if (!user) return;
  $("#userName").text(user.name);
  $("#userRole").text(user.role);
});
