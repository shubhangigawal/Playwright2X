
const BASE_URL = "https://courses.thetestingacademy.com/";

//BASE_URL = "https://courses.thetestingacademy.com/";  // This will throw an error because we cannot reassign a value to a constant variable.
//TypeError: Assignment to constant variable.
//console.log(Base URL);  // This will print the value of Base URL to the console.  


let name = "table";
name = "chair";  // This is allowed because we can reassign a value to a variable declared with let.
{
    let name = "sofa";  // This is a different variable with the same name, but it is scoped to this block.
}
function say() {
    let name = "sofa";  // This is a different variable with the same name, but it is scoped to this function.
}
say();
say();