// Mảng (Array) dùng để lưu trữ nhiều giá trị trong 1 biến. Mỗi giá trị cách nhau qua dấu ","
// Dấu hiệu nhận biệt: []

let danh_sách_chép_phạt = ['Hiền','Mkhang','Duy']

// Có 2 phần trong array: index (vị trí của ptu), element (phần tử). Index đầu tiên bắt đầu là số 0

// in ptu
console.log(danh_sách_chép_phạt[1]);

// Có 5 phương thức cơ bản trong Array
// 1.Duyệt mảng 
for(let i = 0; i < danh_sách_chép_phạt.length; i++) {
    console.log(danh_sách_chép_phạt[i]);
}

// 2. thêm phần tử 
// push(): thêm ptu vào cuối
danh_sách_chép_phạt.push('duyên anh')
console.log(danh_sách_chép_phạt);

// splice(): thêm ptu vào vị trí bất kỳ
danh_sách_chép_phạt.splice(1, 1, 'Phúc')
console.log(danh_sách_chép_phạt);

// 3. Cập nhật ptu
danh_sách_chép_phạt[3]= 'Duy Anh'
console.log(danh_sách_chép_phạt);

// 4. Tìm kiếm ptu: indexOf()
console.log(danh_sách_chép_phạt.indexOf('Hiền'));
console.log(danh_sách_chép_phạt.indexOf('Duyên Anh'));

// 5. Xóa ptu: splice(start, deleteCount)
let arr = [10, 20, 30, 40, 50]

arr.splice(1, 2)
console.log(arr);

// Object (đối tượng): chứa những cặp key-value
// Dấu hiệu nhận biết: {}
let person = {
    'name': 'Duy',
    'age': 14 ,
    'School': 'Bình Đa'
}

// Truy xuất object
// C1
console.log(person.School);
// C2
console.log(['age']);

// Có 5 phương thức cơ bản trong Object
// 1. Duyệt object: for ... in
for (let key in person) {
    console.log(key);
}

// 2. Thêm khóa

// C1
person.gt = 'Nam'
console.log(person);

// C2
person['sở_thích'] = 'Đá bóng'
console.log(person);

// 3. Tìm kiếm 
if ('age' in person) {
    console.log('Có key age trong person');
}

// 4. Xóa khóa
delete person.name
console.log(person);

// DOM là cách trình duyệt web sử dụng và thao tác với các trang web. DOM có cấu trúc giống cây (tree). Cao nhất là document
let ht = document.getElementById('code2')
console.log();

let noi_dung = ht.innerHTML
console.log(noi_dung);

noi_dung_moi = noi_dung + " chào"
alert(noi_dung_moi)

ht.innerHTML = noi_dung_moi

// Các phương thức cơ bản trong DOM
// getElementsByTagName
let tagName = document.getElementsByTagName('p')
console.log(tagName);

// getElementsByClassName
let className = document.getElementsByClassName('code4')
console.log(className);

// QuerySelector
let query = document.querySelector('#code1')
let query2 = document.querySelector('#code5')

// createElement
let create = document.createElement('div')

// appendChild: thêm phần tử con vào phần tử cha

//innerHTML: thay đổi nội dung bên trong phần tử

// style: thay đổi thuộc tính css của phần tử


