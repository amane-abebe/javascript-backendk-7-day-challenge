
//regular function
function add(a,b){
return a+b;
}
console.log(add(10,20));

//arrow function
const adds = (a,b)  =>{
              return a + b;
};

console.log(adds(10,20));

//arrow function

const greet = name => `Hello ${name}`;
const square =  number => number *number;

const isAdult = age => age >= 18;
console.log(greet("Abel"));
console.log(square(5));
console.log(isAdult(22));

const price = 100;
const quantity = 3;

console.log(`Total Peice: ${price * quantity}`);
//array destructing
const colors = ["Red", "Green","Blue"];

const [first,second, third] = colors;
console.log(first);
console.log(second);
console.log(third);
//object destructing
const user ={
  name: "abel",
age:22,
email:"abebe@gmail.com"
 };

const { name,age,email} = user ;

console.log(name);

console.log(email);
console.log(age);
//combine array
const firstA = [1,2,3];
const secondA = [4,5,6];

const combined = [...firstA,...secondA];
console.log(combined);

//copy and update an object

const userA = {
              name : "Abel",
              age: 22
};

const updatedUser = {
              ...user,
              age:23
};

console.log(updatedUser);

//rest operator

function calculateTotal (...prices){
              return prices.reduce((total,price)=> total + price,0);
}

console.log(calculateTotal(100,200,300));
//multiply function

const multiply = (a,b) =>  {
  return a * b ;
}

console.log(multiply(5,6));

let nameA = " abel";
 let ageA = 22;
 let city = "tokyo";

 console.log(`hello ${nameA} your age is 
  ${ageA} and you  live in  ${city}`);

 const fruit = ["Mango","Apple" ,"Banana"];

 const [firstB , secondB] =fruit;
 console.log (firstB);
 console.log(secondB);

 const student = {
  nameB : "Sara",
  ageC : 21,
  departmennt : "IT"
 };
//object destracting
 const {nameB , ageC , departmennt }= student;
 console.log(nameB);
 console.log(ageC);
 console.log(departmennt);
 //spread operator
 const numbers1 = [1,2,3];
 const numbers2 = [4,5,6];

 const combines = [...numbers1,...numbers2];
 console.log(combines);
 //object spread operator // change age value in to 23
const userB = {
  nameD:"Abel",
  ageC: 22
};
  const combineed = {
    ...userB,
    ageC : 23
  };

console.log(combineed)
//Rest operator 
function sumAll(...numbers){
  return numbers.reduce((total,number)=> 
   total+number,0)
  };

console.log(sumAll(10,20,30));

//scope
function scopeExample(){
  const car = "Toyota"; 
console.log(`My favorite car is ${car}`);
}

scopeExample()