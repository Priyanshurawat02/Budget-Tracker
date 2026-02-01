export default function Summary({ totalIncome, totalExpense }) {
    const balance = totalIncome - totalExpense

    return (
        <div className="summary">
            <div className="summary-card balance-card">
                <h3>Balance</h3>
                <p>{balance.toFixed(2)}</p>
            </div>

            <div className="summary-row">
                <div className="summary-card income-card">
                    <h3>Income</h3>
                    <p>{totalIncome.toFixed(2)}</p>
                </div>

                <div className="summary-card expense-card">
                    <h3>Expense</h3>
                    <p>{totalExpense.toFixed(2)}</p>
                </div>
            </div>
        </div>
    )
}