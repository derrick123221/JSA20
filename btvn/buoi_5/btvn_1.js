let form = document.querySelector("form");

// Hiển thị dữ liệu đã lưu khi mở lại trang
document.getElementById("showName").textContent = localStorage.getItem("name");
document.getElementById("showEmail").textContent =
  localStorage.getItem("email");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();

  localStorage.setItem("name", name);
  localStorage.setItem("email", email);

  document.getElementById("showName").textContent =
    localStorage.getItem("name");
  document.getElementById("showEmail").textContent =
    localStorage.getItem("email");
});
