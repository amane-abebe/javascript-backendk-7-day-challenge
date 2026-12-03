
const products = ["Laptop","Phone","Keyboard","Mouse","Monitor"];

//print the first product
console.log(products[0])
//print the last product using length
    if (products.length = 5)
    {
              console.log(products[4])
    }         
//print the total number of product
let totalnumber = products.length
console.log(totalnumber);

//add Headphones
products.push("Headphones");
console.log(products);
products.pop();
console.log(products);
console.log(products.includes("Phone"));

products.forEach(function(products){
              console.log(products);
} )
products.forEach(products => {
              console.log(products)
})

products.map(function(products) { 
  let upercase = products.toUpperCase() 
    console.log(upercase) 
})

let upper = 
products.map(products => products.toUpperCase() 
             
)
 console.log(upper)

const prices = [100,200,300];

const newPrices = prices.map(price =>price*2);

console.log(newPrices);

const ages = [15,20,17,25];
const adults = ages.filter( ages=>ages >18 )
const minor =ages.filter(ages => ages<18);
console.log("they are minor " + minor)
console.log(adults);
const adultse = ages.find(ages => ages >= 18)
console.log(adultse);


const student = [
              {name:"Abel",age:22, score:85},
              {name: "Sara",age:17, score:92},
              {name:"Dawit",age:20, score:65},
              {name:"Marta",age:16,score:78},
];
student.forEach(function(student){
              console.log(student.name);
})
//check age
const above18 = student.filter(student => {
              return student.age >= 18;
    
});

console.log(above18);
//check dawit name
const dawit = student.find(student =>{
              return student.name === "Dawit";
});
console.log(dawit);
//making names only array
const name = student.map(student=>{
            return student.name 

})
console.log(name)

const highScores = student.filter(student => {
              return student.score >= 80;
})
console.log(highScores)



const student1 = "Abel";
const student2 = "Sara";
const student3 = "Dawit";

const students = ["Abel","Sara","Dawit"];
students.forEach(student => {
              console.log(student)
})
for(let i=0;i<students.length;i++){
              console.log(students[i]);
}

students.forEach(function(student){
              console.log(student)

})
students.push("Hillina");
console.log(students);
students.pop()
console.log(students);
students.unshift("Hana");
console.log(students);
students.shift();
console.log(students);
console.log(students.length);
console.log(students.includes("Sara"));
console.log(students.indexOf("dawit")); 