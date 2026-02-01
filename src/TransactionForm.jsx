import { useState } from "react"

export default function TransactionForm ({onAddTransaction}){

    const [description, setDescription] =useState("")
    const [amount , setAmount] = useState("")
    const [type ,setType] =useState("expense");

    const handleSubmit= (e) =>{
        e.preventDefault()

        if(!description || !amount){
            alert("Please fill all fields")
            return
        }

        const newTransaction ={
            id: Date.now(),
            description: description,
            amount:parseFloat(amount),
            type: type
        }

        onAddTransaction(newTransaction)
        setDescription("")
        setAmount("")
        setType("expense")
    }

    return(
        <div className="transaction-form">
            <h2>Add Transaction</h2>

        <form onSubmit={handleSubmit}>
            <input placeholder="Enter Description"
            type="text"
            value= {description}
            onChange={(e) => setDescription(e.target.value)}></input>

        <input placeholder="Enter amount"
            type="number"
            value= {amount}
            onChange={(e) => setAmount(e.target.value)}></input>

        <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="income"> Income</option>
            <option value="expense">Expense</option>
        </select>

        <button type="submit"> Add Transaction </button>
        </form>
    </div>
    )
}