// =====================================================
// null vs undefined in JavaScript - Simple Explanation
// =====================================================

// ---------------------------------
// 1. undefined
// ---------------------------------
// "undefined" means a variable has been declared, but no value has been assigned to it yet.
// It is automatically given by JavaScript.

let name;
console.log(name);           // undefined
console.log(typeof name);    // "undefined"

// undefined also appears when:
// - A function does not return anything
// - An object property does not exist
// - A function parameter is not provided

function greet() {
    // no return statement
}
console.log(greet());        // undefined

let person = { firstName: "Shubhangi" };
console.log(person.age);     // undefined (property does not exist)

function sayHello(msg) {
    console.log(msg);
}
sayHello();                  // undefined (no argument passed)

// ---------------------------------
// 2. null
// ---------------------------------
// "null" is an assignment value. It means "no value" or "empty".
// You intentionally set a variable to null when you want to say "this is blank / nothing".

let emptyBox = null;
console.log(emptyBox);       // null
console.log(typeof emptyBox);  // "object"  (this is a known bug in JavaScript)

// ---------------------------------
// Simple Analogy
// ---------------------------------
// Think of a lunchbox:
// - undefined: The lunchbox exists, but you haven't put anything inside yet.
// - null:      You intentionally left the lunchbox empty.

// ---------------------------------
// Key Differences Summary
// ---------------------------------
// | Feature      | undefined              | null                        |
// |--------------|------------------------|-----------------------------|
// | Meaning      | Not assigned yet       | Intentionally empty         |
// | Type         | "undefined"            | "object" (bug)              |
// | Set by       | JavaScript automatically | Programmer intentionally   |
// | Use case     | Default state          | Clear a value deliberately  |

// ---------------------------------
// Practical Examples
// ---------------------------------

let score;                   // declared but not assigned -> undefined
console.log("score:", score);

score = 100;                 // now it has a value
console.log("score:", score);

score = null;                // programmer clears the value intentionally
console.log("score:", score);

// ---------------------------------
// Equality Check
// ---------------------------------
console.log(undefined == null);   // true  (loose equality)
console.log(undefined === null);  // false (strict equality - different types)

// ---------------------------------
// When to use what?
// ---------------------------------
// Use undefined when:
//   - You want JavaScript to handle the default state.
//   - Checking if a variable/property exists.

// Use null when:
//   - You want to explicitly say "this variable is empty".
//   - Resetting an object reference or clearing a value on purpose.
