var v = 10
let l = 40

const c = 4.5

var browser = "chrome"
var browswer = "firefox"
browsser = "edge"

//for, functions

var testCases = ["login", "signup", "logout"
];

for (var i = 0; i < testCases.length; i++) {
    console.log("Running test case: " + testCases[i]);
}

console.log("Loop counter leaked outside", i);
