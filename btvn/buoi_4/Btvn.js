
let users = [
    {id: 1, name: 'An'},
    {id: 2, name: 'Duy'}
];


users.push({id: 3, name: 'Nam'});

for (let i = 0; i < users.length; i++) {
    if (users[i].id == 2) {
        users[i].name = 'Minh';
    }
}

for (let i = 0; i < users.length; i++) {
    if (users[i].id == 3) {
        users.splice(i, 1);
    }
}

for (let i = 0; i < users.length; i++) {
    console.log(users[i]);
}

let person = {
    name: 'Duy',
    age: 14,
    school: 'Binh Da'
};

person.email = 'duy@gmail.com'

delete person.age;

for (let key in person) {
    console.log(key, person[key]);
}

