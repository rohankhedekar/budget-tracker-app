import React from 'react';
import { Expense } from '../App';

type Props = {
  expenses: Expense[];
};

export default function Summary({ expenses }: Props) {
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);


  const formattedTotal = total.toLocaleString('en-IN');

  const categoryTotals = expenses.reduce((acc: any, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  const maxExpense = Math.max(...expenses.map(e => e.amount), 0);
  

  return (
    <div style={{ margin: '20px 0', textAlign: 'center' }}>
      <h3 style={{ color: '#4CAF50' }}>Total: ₹{formattedTotal}</h3>
      <p>{expenses.length} transactions</p>
      
      <p>Highest: ₹{maxExpense.toLocaleString('en-IN')}</p>

      <div style={{ marginTop: '10px' }}>
        {Object.entries(categoryTotals).map(([cat, amt]) => (
          <p key={cat}>
            {cat}: ₹{(amt as number).toLocaleString('en-IN')}
          </p>
        ))}
      </div>
    </div>
  );
}