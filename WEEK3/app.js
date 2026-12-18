// comment
console.log("Hello, World!");
 

// Template literal 
const name = "Mai";
console.log(`I'm ${name}!`);
console.log(`I'm ${name}!
        and 400 year old`);

// Arrow declaration

function addTwo(num1, num2) {
    return num1 + num2;
}

// expression function เก็ยไว้ในตัวแปร
const plusTwo = function (num1, num2) {
    return num1 + num2;
};
// Arrow function  รูปแบบ 1
const addThree = (num1, num2) => {
    return num1 + num2;
}

// Arrow function  รูปแบบ 2 ไม่มี ruturn
const plusTwoversion2 = (num1, num2) => num1 + num2;

// ขอฟังก์ชั่นแบบ คูณ 4 รูปแบบ version 1-4
// version 1
function multiply1(num1, num2) {
    return num1 * num2;
}
// version 2
const multiply2 = function (num1, num2) {
    return num1 * num2;
}
// version 3
const multiply3 = (num1, num2) => {
    return num1 * num2;
}
// version 4 
const multiply4 = (num1, num2) => num1 * num2;

// Spread Operator ...กระจาย
let max = Math.max(2,4,6,1,5,10,3);
let min = Math.min(2,4,6,1,5,10,3);

console.log(max);
console.log(min);

const nums = [123, 456, 789, 1011, 1213];
console.log (Math.max(...nums));
console.log (Math.max(nums)); // NaN

const nums2 = [123, 456, 789, 1011, 1213];
const nums3 = [1415, 1617, 1819, 2021, 2223];
const total = [...nums2 , ...nums3];
console.log(total);

// Rest Parameter ...รวม
function user (...userData) {
    console.log(userData);
}

user("Mai", "20", "Male", "Play Game", "Student");


function person (FristName, LastName, ...Hobbies) {
    console.log(FristName);
    console.log(LastName);
    console.log(Hobbies);
}

person("Teerasak", "Sum-u-dom", "Play game", "Promming", "Sleep");

// Destructuring
// แกะค่าออกจาก Array, Object
// Destructuring Array
const foo = ["One", "Two", "Three"];
const [Red, Green, Yellow] = foo

console.log(Red);
console.log(Green);
console.log(Yellow);

const student = {
    name1: "Teerasak",
    position: "Student",
    age: 20,

}

console.log(student);

const {name1, position, age} = student;
console.log(name1);
console.log(position);
console.log(age);


