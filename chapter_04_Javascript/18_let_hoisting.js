console.log(score); //ReferenceError: Cannot access 'score' before initialization
let score = 100;
console.log(score); //100       

{
    //---TDZ for "score" starts here
    //console.log(score); //ReferenceError: Cannot access 'score' before initialization
    //score = 50; //ReferenceError: Cannot access 'score' before initialization
    //typeof score; //ReferenceError: Cannot access 'score' before initialization
    //---TDZ for "score" ends here  ----
    let score = 100;     //declration reachedddd, TDZ ends, score is initialized with 100
    console.log(score); //100  //safe to access and use "score" here        












}