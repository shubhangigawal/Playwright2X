var a = 10;
console.log(a);

function printhello() {

    console.log("Hello, How are you!");

    var a = 20; //local scope
    console.log(a);
    if (true) {
        var a = 30; //global scope
        console.log(a);
    }
}
printhello();

