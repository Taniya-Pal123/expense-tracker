import React from 'react'
import { Trash2 } from 'lucide-react';

const ExpenseList = ({expenses,onDeleteExpense}) => {


  return (
  <>
    <h2 className="text-2xl mt-6 font-bold">Expense History</h2>

    {expenses.length === 0 ? (
      <p className="text-gray-500 mt-5">No expenses added yet.</p>
    ) : (
      expenses.map((expense, index) => (
        <div key={index} className='flex justify-between items-center border-b border-dashed border-gray-400 py-3'>
         <div className="flex gap-4 items-start">

      {/* Category */}
      <div className="border px-3 py-1 mt-2 text-xs font-bold uppercase">
        {expense.category}
      </div>

      {/* Title & Date */}
      <div>
        <h3 className="text-xl font-bold">
          {expense.title}
        </h3>

        <p className="text-gray-500 text-sm">
          {expense.date}
        </p>
      </div>
    </div>

     <div className="flex items-center gap-5">
      <h2 className="text-xl font-bold">
        ₹{expense.amount}
      </h2>

      <button 
      onClick={()=> onDeleteExpense(index)}
      className="text-red-500 text-xl active:scale-95">
          <Trash2 />
      </button>
    </div>
        </div>
      ))
    )}
  </>
)
}
export default ExpenseList