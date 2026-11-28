// Hàm là khối mã được thiết kế để thực hiện một nhiệm vụ nào đó
// Tham số (parameter): là biến, nơi nhận giá trị từ bên ngoài tuyền vào trong hàm để sử dụng

function xinChao() {
    console.log('Xin chào');
}
console.log(xinChao());


// Có hai loại hàm: hàm ko có giá trị trả về và hàm có giá trị trả về
// return
function tinhTong(a, b) {
    return a + b
}
console.log(tinhTong(10, 20))


// Thực hành hàm
// B1

function tinh_tong(n) {
    let tong = 0
    for (let i = 1; i <= n ; i++) {
        tong = tong + i
    }
    return tong
}
console.log(tinh_tong(5));

// B2
function Celsius(C) {

    return (C * 1.8) + 32
}
console.log(Celsius(100));//Tính độ F

function Fahrenheit(F) {

    return (F - 32) / 1.8
}
console.log(Fahrenheit(212));// Tính độ C

// LocalStorage: cho phép lưu trữ dữ liệu dưới dạng cặp key-value
// lưu giá trị vào local storage
localStorage.setItem("tuoi", 30)

// Lấy giá trị trong local storage
let tuoi = localStorage.getItem("tuoi")
console.log(tuoi);

// Xóa dữ liệu trong local storage
localStorage.removeItem("tuoi")

// Lấy dữ liệu từ form
let form = document.querySelector("form")
console.log(form);

// Lắng nghe sự kiện của form
form.addEventListener("submit", function(event) {
    event.preventDefault()//Ngăn việc tải lại trang của trình duyệt

    // lấy giá trị trong input
    fname = document.getElementById("fname").value.trim()
    console.log(fname);
    lname = document.getElementById("lname").value.trim()
    console.log(lname);
    
    // lưu giá trị của user dưới dạng là object
    let user = {
        "first_name":fname,
        "last_name":lname
    }
    console.log(user);
})


