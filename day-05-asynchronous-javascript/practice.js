
//synchronous example

console.log("First synchronous");

//Asynchronous example

console.log("First");

//setTimeout(function (){
              //console.log("Second");},-10

//);
console.log("Third");
//predict the out put 
console.log("A");

//setTimeout(function (){
//              console.log("B");
//}, 1000);

console.log("c")

//callbacks
function greet(name, callback){
              console.log("Hello " + name);

              callback();
}
function sayGoodbye(){
              console.log("Goodbye!");
}
greet("Abel" , sayGoodbye);
//callbacks
function customersName(name,callback){
         console.log("Processing order for " + name);
              callback();
}
function order (){
              console.log("Order completed");
}
customersName("Abel",order)
//other callback function
function calculate(a, callback){
              console.log(a + 10)
              callback();
}
function showMessage(){
              console.log("Calculation finished!") 
}
calculate(5 , showMessage);

function processPayment(amount,callback) {
              console.log("Payment received: " + amount);
              callback();
}
function sendReceipt(){
              console.log("Receipt sent successfully!")
}
processPayment(500,sendReceipt);

const Payment = new Promise((resolve,reject) => {
              console.log("Processing Payment...");

              setTimeout(()=>{
                      let paid = true;          
             
          

              if (paid) {
                            resolve("payment successful!");
              }else {
                            reject("Payment failed");
              } } , 2000);
});

Payment
  .then((result)=> {
              console.log(result);
  })
  .catch((error)=> {
              console.log(error);
  });
//promise exercise
const checkingPayment = new Promise((resolve,reject)=>{
              console.log("checking the payment");
           
              let paid = false;
              if (paid){
                            resolve("The order is confirmed!")
              }else{
                            reject("Payment is unsuccessful!")
              }
}) 

.then((result)=>{
              console.log(result);
})
.catch((error)=>{
          console.log(error);
})
//understand async
async function greet() {
              return "Hello Abel";
}

greet().then((result)=> {
              console.log(result)
});
//function await 
function getPayment() {
              return new Promise((resolve)=> {
                            setTimeout(() => {
                                          resolve("Payment successful! AAA");
                            }, 2000);
              })
}

async function processOrder() {
              console.log("Processing order...");

              const result = await getPayment();

              console.log(result)
}
processOrder()
//await
function getUser(){
              return new Promise((resolve)=> {
                           resolve ("user found : abel");
              })
}
async function showUser(){
              const showeit = await getUser()
              console.log(showeit);
}

showUser()
//try catch
async function getUser() {
              return "Abel";
}

async function showUser() {
              try{
                            const result = await getUser();
                            console.log(result);
              }catch (error){
                            console.log("Error: ", error);
              }
}

showUser();

//try catch exercise

function getPayment() {
              return new Promise ((resolve,reject)=>{
                  let paidg = true;
                            if (paidg){
                            resolve("Payment successful!cc")
              }else
                            reject("payment failed CCC")        
});              
}
Payment
.then ((result)=>{
              console.log(result);
})
.catch((error)=>{
              console.log(error);
})

//try catch exercise
async function getUSER() {
              return "Abel";
}
async function processPayments() {
              try{
                            const result = await getUSER();
                            console.log(result)
              }
              catch (error){
                            console.log("Error:", error);
              }
              

}
processPayments();
//other promise order
async function checkOrder(){
              return  new Promise((resolve,reject)=>{
                            let orderAvailable = false;
                            
                            if(orderAvailable){
                                          resolve("ordered confirmed ii");
                            }else
                                          reject("order unavailable !")
              })
}
/*
checkOrder()
.then ((result)=>{
     console.log(result);
}) 
.catch((error)=>{
              console.log(error);
});
*/

async function checkoders() {
              

              try {
                   const result =  await checkOrder()
                   console.log(result);       
              }catch(error){
                            console.log("error:",error);
              }
}
checkoders();