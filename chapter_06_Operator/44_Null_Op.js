//??

console.log(null >= 0); //  null == 0 or null > 0
console.log(null === 0);

//?? Nullish
let amul = null;
let milk_requied = amul ?? "Nandini milk";
console.log(milk_requied); // Nandini milk
