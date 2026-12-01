
//object creation
const user = {
              id : 1,
              name : "Abel",
              age : 22 ,
              email: "abel@gmail.com",
              role:"student",
              isActive: true
};
console.log(user);

//Accessing object properties
console.log(user.name);
console.log(user.age);
console.log(user.email);
console.log(user["role"]);

//modifying objects
user.age = 23;
user.role = "admin";
user.phone = "0912345678";

delete user.isActive;
console.log(user);

//object methods and this
const bankAccount = {
              owner:"Abel",
              balance:5000,

              deposit: function(amount) {
                            this.balance += amount;
              },

              withdraw : function(amount){
                            this.balance -= amount;
              },

              checkBalance : function(){
                            console.log("current balance :", this.balance);
              }
};

bankAccount.deposit(1000);
bankAccount.withdraw(500);

bankAccount.checkBalance();

//nested 

const customer = {
   name: "sara",
   email:"sara@gmail.com",

   address : {
              city:"Bahir Dar",
              country:"Ethiopia",
              posalCode:1000
   }
}

console.log(customer.address.city);
console.log(customer.address.country);

 //arrays of object

 const users = [
              { id:1, name: "Abel", age:22, role:"student"},
              { id:1, name: "Sara", age:25, role:"admin"},
              { id:1, name: "Dawit", age:19, role:"student"},
 ];

 //array method

 const admin = user.find(function(user){
              return user.role === "admin";

 });

 console.log(admin);

 const adults = user.filter(function(user){
              return user.age >= 22;
 });

 console.log(adults);

 //main project
 const users = [
              {
                            id:1,
                            name:"Abel",
                            age:22,
                            role:"student",
                            address:{
                                          city:"Bahir Dar",
                                          country:"Ethiopia"
                            }
              },
              {
                      
                            id:2,
                            name:"Sara",
                            age:25,
                            role:"admin",
                            address:{
                                          city:"Addis Ababa",
                                          country:"Ethiopia"
                            }      
              },
              {

                            id:3,
                            name:"",
                            age:22,
                            role:"student",
                            address:{
                                          city:"Bahir Dar"
                                          country:"Ethiopia"
                            }
              }
 ]