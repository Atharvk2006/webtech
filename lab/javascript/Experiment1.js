const a=10; //value never changes all over the code
console.log(a); //to print the value

let b=20;
var c=30;
{                   //scope declaration
 let b=200;
 var c=300;
 console.log(b,c);     
}
 console.log(b);      //do not take the scope value b=200(let)
  console.log(c);     //continues with scope value c=300(var)
//difference bet var and let is only under scope

let name = "Atharv";          // String
let age = 20;               // Number
let isCoding = true;        // Boolean
let data;                   // Undefined
let response = null;        // Null (Note: typeof null is 'object' due to a legacy bug)
let largeNumber = 9007199254740991n; // BigInt

console.log(name,age,isCoding,data,response,largeNumber);   
  
//Activity 1 (student info)
let student_name="Atharv"
let roll_no=40;
let email="atharvk@gmail.com";
console.log(student_name,roll_no,email)
 

//Activity 2 (odd-even)
let num1=3;
if(num1%2==0)
 {console.log("Even number")}
else
 {console.log("odd number")}

//Activity 4 (print numbers)
for(i=1;i<6;i++)
{
    console.log(i)
}

//Activity 3 (student pass or fail)
let marks=55;
if(marks<40)
 {  
    console.log("fail")
    document.write("fail<br>")
 }
else
 {
    console.log("pass")
    document.write("pass<br>")
 }

//Activity 5 (assigning)
let e=50;
let f=60;
e=f;
console.log(e,f)
console.log(e,f)
e=70;
console.log(e,f)

//Activity 6 (web browser)
console.log("console on web browser inspect")

//Activity 7 (write on browser)
document.write(`${student_name}, ${roll_no}, ${email}`);

//Activity 8 ()