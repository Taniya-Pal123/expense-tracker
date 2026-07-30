import React from 'react'

const TotalExpense = ({expenses}) => {

  const total = expenses.reduce((sum,expense)=>{
    return sum + Number(expense.amount)
  },0)

  
  return (
     <div className="mt-6 flex justify-between items-center border-t-2 border-black pt-4">
      <h2 className="text-2xl font-bold">
        Total Expense
      </h2>

      <h2 className="text-xl font-bold">
        ₹{total}
      </h2>
    </div>
  )
}

export default TotalExpense