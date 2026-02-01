import { useState } from 'react'
import './App.css'
import Header from './Header'
import Summary from './Summary'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'


function App() {

  const [transactions, setTransactions] =useState([])

  const addTransaction =(transaction) =>{
    setTransactions([...transactions, transaction])
  }

  const deleteTransaction =(id) => {
    setTransactions(transactions.filter((transaction) => transaction.id !== id))
  }

  const totalIncome =5000
  const totalExpense =2000

  return (
    <div className='app'>
     <Header/>
     <div className='container'>
      <Summary totalIncome={totalIncome} totalExpense={totalExpense}/>
      <TransactionForm onAddTransaction={addTransaction}/>
      <TransactionList
      transactions={transactions}
      onDeleteTransaction={deleteTransaction}/>

     </div>
    </div>
  )
}

export default App
