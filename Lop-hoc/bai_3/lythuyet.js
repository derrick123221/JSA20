// Có 4 loại toán tử
// Toán tử gán
// Toán  tử số học
// Toán tử so sánh
// Toán tử logic

let x = 20
let y = 10


// Các phép toán tử
console.log(x+y)
console.log(x-y)
console.log(x*y)
console.log(x/y)
console.log(x%y)//chia lấy dư

// toán tử gán: =
let name = 'Hiền'

// toán tử gán cộng 
let a = 10
a += 5 // a=a+5
console.log(a)

a -= 2 //a = a-2
a *= 5 //a = a*5
a /= 3 //a = a/3

// toán tử so sánh sẽ trả về giá trị boolean 
let c = 5
let d = 10

console.log(c > d)//false
console.log(c < d)//true
console.log(c == d)//false - so sánh bằng
console.log(c !== d)//true - so sánh khác

let e = 10 
let f = '10'

console.log('ví dụ về so sánh bằng');
console.log(e == f);
console.log(e === f);

// 2 dấu bằng chỉ so sánh giá trị không so sánh kiểu dữ liệu
// 3 dấu bằng so sánh cả hai giá trị và kiểu dữ liệu

// toán tử logic trả về kết quả dưới dạng boolean, có 3 toán tử logic cơ bản: and, or và khác
let g = true
let h = false

// toán tử logic and: &&
console.log(g && h) //false

// toán tử logic or: ||
console.log(g || h) //true

// toán tử logic khác: !
console.log(!g) // false

// câu điều kiện
// có 3 loại câu điều kiện: thiếu, đủ, đa nhánh
let tuoi = 12

if (tuoi >= 12 && tuoi <=18) {
    console.log('vị thành niên')
} else {
    console.log('Người già')
}

// Vòng lặp hữu hạn(for)
for (let i = 1; i < 11; i++) {
    console.log(i);
}

// Vòng lặp vô hạn(while)
let i_1 = 1
while (i_1 < 6) {
    console.log(i_1);
    i_1++
}

// Vòng lặp do while
let j = 1

do {
    console.log(j);
    j++
} while (j < 6)


