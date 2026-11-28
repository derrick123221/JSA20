
let n;

do {
    n = Number(prompt("Nhập số nguyên dương n:"));

    if (n <= 0 || n % 1 != 0) {
        console.log("Vui lòng nhập số nguyên dương!");
    }
} while (n <= 0 || n % 1 != 0);

let tongChan = 0;
let tongLe = 0;

for (let i = 1; i <= n; i++) {
    if (i % 2 == 0) {
        tongChan += i;
    } else {
        tongLe += i;
    }
}

console.log("Tổng số chẵn: " + tongChan);
console.log("Tổng số lẻ: " + tongLe);
