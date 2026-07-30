import React, { useState } from "react";
import ExpenseList from "./ExpenseList";
import TotalExpense from "./TotalExpense";

const ExpenseForm = ({onAddExpense,expenses,onDeleteExpense}) => {

const [formData, setFormData] = useState({
  title: "",
  amount: "",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
});

const handleSubmit = (e)=>{
    e.preventDefault()
   onAddExpense(formData);

    setFormData({
        title: "",
  amount: "",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
    })
    
    
    
}

const handleChange = (e)=>{
    const { name, value } = e.target;

    setFormData({
        ...formData,
        [name] : value
    })
}

  return (
    <div className="min-h-screen bg-blue-200 flex justify-center items-center p-5">
      <div className="w-full max-w-2xl bg-[#f8f2e8] border-2 border-[#d6cfc2] p-8 rounded-md shadow-lg">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-widest uppercase">
            Expense Tracker
          </h1>

          <p className="text-gray-500 mt-2">
            ── keep every rupee accounted for ──
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>

          {/* Expense Name */}
          <div>
            <label className="block mb-2 font-semibold uppercase tracking-wide">
              Expense Name
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Coffee with client"
              className="w-full border border-gray-400 px-4 py-3 outline-none focus:border-black"
              required
            />
          </div>

          {/* Amount + Category */}
          <div className="grid grid-cols-2 gap-5">

            <div>
              <label className="block mb-2 font-semibold uppercase tracking-wide">
                Amount (₹)
              </label>

              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0"
                min="0"
                className="w-full border border-gray-400 px-4 py-3 outline-none focus:border-black"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold uppercase tracking-wide">
                Category
              </label>

              <select className="w-full border border-gray-400 px-4 py-3 outline-none focus:border-black"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required>

                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Entertainment</option>
                <option>Others</option>
              </select>
            </div>

          </div>

          {/* Date */}
          <div>
            <label className="block mb-2 font-semibold uppercase tracking-wide">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-gray-400 px-4 py-3 outline-none focus:border-black"
              
            />
          </div>

          {/* Button */}
          <button
          
            type="submit"
            className="w-full bg-[#2f2925] text-white py-3 text-lg font-bold uppercase hover:bg-black transition duration-300"
          >
            + Add Expense
          </button>


         
        </form>
        <ExpenseList expenses = {expenses} onDeleteExpense={onDeleteExpense}/>
        <TotalExpense expenses={expenses}/>
      </div>

      
    </div>
  );
};

export default ExpenseForm;