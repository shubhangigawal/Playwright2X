let a = 10; //global scope
console.log(a);
//defnation of function
function printhello() {

    console.log("Hello, How are you!");

    let a = 20; //local scope
    console.log(a);
    if (true) {
        let a = 30; //global scope
        console.log(a);
    }
    console.log("Function ->", a);
}
printhello();

