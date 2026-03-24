import React from 'react';
import { Expense } from '../App';

type Props = {
  expenses: Expense[];
  deleteExpense: (id: number) => void;
};

export default function ExpenseList({ expenses, deleteExpense }: Props) {
  return (
    <div>
      {expenses.map((e) => (
        <div
          key={e.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            background: '#f1f3f5',
            padding: '10px',
            marginBottom: '8px',
            borderRadius: '6px',
            alignItems: 'center',
          }}
        >
          <div>
            <strong>₹{e.amount.toLocaleString('en-IN')}</strong>
            <br />
            <small>
              {e.category} • {e.date}
            </small>
          </div>

          <button
            onClick={() => deleteExpense(e.id)}
            style={{
              background: '#ffe5e5',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              padding: '5px 10px',
            }}
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}