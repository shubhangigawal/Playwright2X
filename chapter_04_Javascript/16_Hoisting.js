// JS Engine
//line by line, JIT Complilation, Execution Context, Hoisting       

console.log(greeting); //undefined
var greeting = "Hello, world!";
console.log(greeting); //Hello, world!

//var.greeting; <--hoisted with undefined

//console.log(greeting); <--undefined
//greeting = "hello world"; <--assignment happens here,
//console.log(greeting); <--hello world

