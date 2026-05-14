
function getUserStatus() {
    console.log(status_code);
    var status_code = "Active";
    console.log(status_code);
}
getUserStatus();

//Note: var is function scoped, so it is hoisted to the top of the function, but it is not initialized until the line where it is defined. Therefore, when we try to access the variable before its declaration, it will be undefined.

