// map() การสร้าง Array ใหม่ จาก Array เดิม
const numbers = [1, 2, 3];
// const doubled =numbers.map( (num) => {return num * 2} )
const doubled = numbers.map ((num) => num * 2);

console.log(doubled);
console.log(numbers);

// filter()
const computer = [
    {ram: 4, hdd: 100},
    {ram: 8, hdd: 200},
    {ram: 16, hdd: 300},
    {ram: 32, hdd: 400},
]
const ihavecpu = computer.filter((computer) => computer.ram === 32)
console.log(ihavecpu);

const newCom = computer.filter(
    (com) => com.ram > 16, // 48
);

// reduce 
