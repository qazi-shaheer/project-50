//  Question 1
let players = [
    { name: "Babar Azam", age: 30 },
    { name: "Shaheen Afridi", age: 25 },
    { name: "Rizwan", age: 33 }
];

players.push({
    name: "Fakhar Zaman",
    age: 35
});

console.log(players);


//  Question 2
let student = {
    name: "Zaheer",
    age: 21,
    city: "Karachi"
};

console.log(`My name is ${student.name}`);
console.log(`My age is ${student.age}`);
console.log(`My city is ${student.city}`);


// Question 3

function Student(name, age) {
    this.name = name;
    this.age = age;
}

Student.prototype.intro = function () {
    console.log(`My name is ${this.name} and my age is ${this.age}`);
};

let student1 = new Student("Zaheer", 21);
let student2 = new Student("Ali", 20);

student1.intro();
student2.intro();