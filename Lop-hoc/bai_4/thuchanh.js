//1.
let student = [
    { name: 'An', age: 15, class: '10A1'},
    { name: 'Binh', age: 16, class: '11A2'},
    { name: 'Chau', age: 15, class: '10A1'},
]
let new_student = {
    name: 'Dung',
    age: 17,
    class: '11A3'
}

student.push(new_student)
console.log(student);

//2.
for(let i = 0; i < student.length; i++) {
    console.log(student[i]);
}

// 3. 
