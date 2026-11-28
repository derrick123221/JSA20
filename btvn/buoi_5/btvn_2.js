let form = document.querySelector("form");

function hienThiHoSo() {
  let duLieu = localStorage.getItem("hoSoCaNhan");
  if (duLieu) {
    let hoSo = JSON.parse(duLieu);
    document.getElementById("showTen").textContent = hoSo.ten;

  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let hoSo = {
    ten: document.getElementById("ten").value.trim(),

  };

  localStorage.setItem("hoSoCaNhan", JSON.stringify(hoSo));
  hienThiHoSo();
});

hienThiHoSo();