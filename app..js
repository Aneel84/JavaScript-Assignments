let rice=120;
let chicken=450;
let rajma=145;

alert("welcome to the grocery store ");

let riceKg=parseFloat(prompt("plz enter the amount of rice"));
let chickenKg=parseFloat(prompt("plz enter the amount of chicken"));
let rajmaKg=parseFloat(prompt("plz enter the amount of rajma"));

let riceBill=rice*riceKg;
let chickenBill=chicken*chickenKg;
let rajmaBill=rajma*rajmaKg;

var totalBill= riceBill+rajmaBill+chickenBill;
console.log("quantity of rice in kg="    +    riceKg    +    "total price of rice only" +     riceBill);
console.log("quantity of chicken in kg" +  chickenKg+   "total price of chicken only" + chickenBill);
console.log("quantity of rajma in kg"+   rajmaKg +   "total price of rajma only" + rajmaBill );
console.log("total bill of your groceries"+totalBill );