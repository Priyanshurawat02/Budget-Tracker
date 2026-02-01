export default function TransactionItem({transaction, onDelete}){
    return (
        <div className={`transaction-item ${transaction.type === 'income' ? "income" :"expense"}`}>
          <div className="transaction-info">
            <p className="transaction-description">{transaction.description}</p>
            <span className="transaction-type">
                {transaction.type ==="income" ? "Income": "Expense"}</span>
          </div>

          <div className="transaction-right">
            <p className="transaction-amount">
                {transaction.type === "income" ? "+" : "-"} {transaction.amount.toFixed(2)}
            </p>
            <button className="delete-btn" onClick={() => onDelete(transaction.id)}>X</button>
          </div>
        </div>
    )
}