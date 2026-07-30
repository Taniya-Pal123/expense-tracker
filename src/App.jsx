import React, { useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList';

const App = () => {

  const [expenses, setExpenses] = useState([])

  const addExpense = (newExpense) => {
       setExpenses([...expenses,newExpense])
       
       
};

const deleteExpense = (idx)=>{
 setExpenses((prevExpenses) =>
    prevExpenses.filter((expense, index) => index !== idx)
)}

  return (
    <div>
      <ExpenseForm onAddExpense = {addExpense} expenses={expenses} onDeleteExpense={deleteExpense}/>
     
    </div>
  )
}

export default App