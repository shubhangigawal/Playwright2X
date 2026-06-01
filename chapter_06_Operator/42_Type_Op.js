console.log(typeof "hello"); // string
console.log(typeof 42); // int -> number
console.log(typeof 31.5); // float -> number
//typeof undefined; // undefined
//(typeof null // object (this is a known quirk in JavaScript)       
//(typeof true//boolean
// 
console.log(typeof []); //-> object)

//Nested Ternary Operator   

let age = 25;
let lifeStage = age < 13 ? "Child" : age < 20 ? "Teenager" : age < 60 ? "Adult" : "Senior";
console.log(lifeStage); // Adult


