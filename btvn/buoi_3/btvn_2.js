
let n = 5;

for (let i = 1; i <= n; i++) {
    let s = "";
    for (let j = 1; j <= i; j++) {
        s += j;
    }
    console.log(s);
}


let str = "abc";
let result = "abc";

for (let i = 1; i >= 0; i--) {
    result += str[i];
}

console.log(result);

