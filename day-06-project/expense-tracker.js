let expenses = [
              {id:1,description:"Lunch",category:"Food", amount:150},
              {id:2,description:"Transport",category:"Travel",amount:100},
              {id:3,description:"internet",category:"Bills",amount:1000},
              {id:4, description:"Dinner",category:"Food", amount:200},
              {id:5,description:"Taxi",category:"Travel",amount:50}
];
//add expense
function addExpense (id, description, category, amount){
 //input validation 
 if (description.trim() === "" || category.trim() === "" || amount <= 0 ){
    console.log("Invalid expense data!");
      return;
  } 
  const newExpense = {
    id:id,
    description:description,
    category,category,
    amount:amount
  };

  expenses.push(newExpense);
  console.log("Expense added successfully!")
}
addExpense(6,"Coffee","Food",50);
addExpense(7,"Coffee","Food",50);
addExpense(8,"","Food",50);
addExpense(9,"Taxi","Travel", -100);
addExpense(10,"Coffee","Food",50);
addExpense(11,"Coffee","Food","hello");
//delete expense
function deleteExpense (id){
  expenses = expenses.filter(expense => expense.id !== id);
}
deleteExpense(2);
deleteExpense(3)
console.log(expenses);

//update expense
function updateExpense(id,newAmount){
  expenses = expenses.map(expense =>{
     if (expense.id === id){
      return {
        ...expense,
        amount:newAmount
      };
     }
     return expense;
  });
}
updateExpense(1,200);
updateExpense(4,250);
updateExpense(5,80);
//view expense 
function viewExpenses() {

  /*               expense.forEach(function(expenses)   {
            
                          console.log(expenses.id);
                          console.log(expenses.description);
                          console.log(expenses.category);
                          console.log(expensed.amount);

               }) */
  expenses.forEach(expenses => {

                          console.log(expenses.id);
                          console.log(expenses.description);
                          console.log(expenses.category);
                          console.log(expenses.amount);
  })
} 
viewExpenses();


  const allAmount = expenses.map(expenses=>{
    return expenses.amount
  })
  console.log(allAmount);
   
 function CalculateTotal(){
    const Total = expenses.reduce((sum,expense)=>{
      return sum + expense.amount;},0);
    
  console.log(`Total expense: ${Total} ETB `);

    }
  CalculateTotal();

  const foodTotal = expenses.reduce((Total,expenses)=>{
    if (expenses.category === "Food"){
      return Total + expenses.amount;
    }

    return Total;
  },0);

  console.log(`Food: ${foodTotal} ETB`);

  const travelTotal = expenses.reduce((Total,expenses)=>{
    if(expenses.category=== "Travel"){
      return Total+expenses.amount;
    }
    return Total
  },0);
  console.log(`Travel: ${travelTotal} ETB`);

  const billsTotal = expenses.reduce((Total,expenses)=>{
    if(expenses.category==="Bills"){
      return Total + expenses.amount;
    }
    return Total

  },0);
  console.log( `Bills: ${billsTotal} ETB`);
//foodCount
  const foodCount = expenses.reduce((count,expenses)=>{
    if(expenses.category ==="Food"){
      return count + 1;
    }
    return count
  },0)
  console.log(`Food expenses: ${foodCount}`);
//TravelCount
  const TravelCount = expenses.reduce((count,expenses)=>{
    if(expenses.category ==="Travel"){
      return count + 1;
    }
    return count
  },0)
  console.log(`Travel expenses: ${TravelCount}`);
//BillsCount
const BillCount = expenses.reduce((count,expenses)=>{
    if(expenses.category ==="Bills"){
      return count + 1;
    }
    return count
  },0)
  console.log(`Bills expenses: ${BillCount}`);
