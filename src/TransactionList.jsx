import TransactionItem from "./TransactionItem"

export default function TransactionList({transactions, onDeleteTransaction}) {
    return(
        <div className="transaction-list">
            <h2>Transactions</h2>

            {transactions.length === 0 ? (
                <p className="no-transactions">No transactions added yet.</p>     
            ) : (
                <div className="transaction-items">
                    {transactions.map((transaction) =>(
                        <TransactionItem
                        key={transaction.id}
                        transaction={transaction}
                        onDelete={onDeleteTransaction}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}