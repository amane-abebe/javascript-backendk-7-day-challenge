
//if statement
const age =22;

if (age >= 18){
    console.log("you are an adult");
    
}

//if,,,else statement

const ages = 16;

if (ages >= 18) {
    console.log("You are an adult");

}else {
    console.log("You are a minor");
}

//else if
const score = 85;

if(score >= 90 ){
    console.log("Grade A");

}else if (score >80 ){
    console.log("Grade B");

}else if (score >= 70){
    console.log("Grade c");
}else if (score >= 50){
    console.log("Grade D");
}else {
    console.log("Fail");
}
//
//Age checker
if (age >= 18){
    console.log("Eligible to register");
}else{
    console.log("Not Eligible");
}

//Login checker
const username = "admin";
const password = "1234";

if (username === "admin" && password==="1234"){
    console.log("Login successful");
}else{
    console.log("Invalid username or passwoed");
}

//Grade calculator



if(score <0 || score>100){
    console.log("invalid");
}
if (score >=90 ){
    console.log("A");
}else if(score >=80 && score <=89){
    console.log("B");
}else if(score >=70 && score<= 79){
    console.log("C");
}else if(score >=50 && score<=69){
    console.log("D");
}else if(score <50){
    console.log("Fail");
}

//for loop

for (let i = 1 ; i <= 5; i ++) {
    console.log(i

    )
}

let count = 10;

while (count <= 15){
    console.log(count);
    count++;
}
//Loop through student
const students = ["Abel","Sara", "Dawit"];

for (let i = 0; i < students.length; i++){
    console.log(students[i]);
}
//print nubers from 1-20

for(let j=1 ; j<=20;j++ ){
    console.log(j);
}

//print even number from 2 to 30
let k = 2;
while(k <=30){
    console.log(k)
    k+=2;
   
  
}
//Multiplicaton Table
const numbers = 5;

for(let y=1;y<=12;y++){
    let result = numbers *y;
    console.log(result);
}
//Sun calculator
let sum=0;
for(let t=1; t<=100 ; t++){
    sum +=t
   
}
 console.log(sum);
 //while loop print 10 to 1

let u = 10;

while(u >= 1){
   
    console.log(u)
     u--;
}
//print odd number
let w =1
while ( w <= 19){
   console.log(w);
   w +=2;
}
//multiply of 7
let o =7;

for(let r = 1; r<=10;r++){
    let results = o * r;
    console.log(results); 
}
//calculate sum of 1 to 50 
let h;
let Totalsum = 0;
for(h=1;h<=50;h++){
    Totalsum +=h
}
console.log(Totalsum);
//print number from 20 to 1

let s=20;
while(s>=1){
    console.log(s);
    s=s-1;
}

//function
// add two numbers in function
function addNumbers() {
    let a = 10;
    let b = 20;

    let result = a + b;
    console.log(result);

}

addNumbers();
// function to greet the users
function greetUser(name){
    console.log("Hello " + name);

}
greetUser("Abel");
greetUser("Sara");

//function with return

function add(a+b){
    return a+b;
}
const resultes = add(10,20);
console.log(resultes);

//greet function 2

function greetU(name){
    console.log("Welcome , "+ name + "!");

}
greetU("Abel");

//addition function 2

function addition(a,b){
    return a+b;
   
}
 let Total = addition(10,20); 
console.log(addition);

// age checker function

function agechecker(ageA){
    if (ageA >=18)
        console.log("Adult")
    else
    console.log("Minor")
}
let ageA = 19;
agechecker(ageA);

//multiplication function

function multiplication(a,b){
    return a*b;
   
}
 resultes = multiplication(5,6);
console.log(resultes);
//maximum number 

function maximum(a,b){
    let max = Math.max(a,b);
    return max;
}
console.log(maximum(8,3));
   