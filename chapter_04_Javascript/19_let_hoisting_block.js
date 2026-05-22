
//let is blocked scoped and hoisted but not initialized with undefined, it is in TDZ until declaration is reached
let x = "gobal";
if (true) {
    let x = "block";
    console.log(x); //block 
    //TDZ for "x" starts here
    //console.log(x); //ReferenceError: Cannot access 'x' before initialization
    //x = "new value"; //ReferenceError: Cannot access 'x' before initialization
    //typeof x; //ReferenceError: Cannot access 'x' before initialization
    //TDZ for "x" ends here 

}
console.log(x); //global

