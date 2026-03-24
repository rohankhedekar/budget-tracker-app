import React from 'react';

type Props = {
  amount: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  category: string;
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  addExpense: () => void;
};

export default function ExpenseInput({
  amount,
  setAmount,
  category,
  setCategory,
  addExpense,
}: Props) {
  return (
    <div style={{ marginBottom: '20px', textAlign: 'center' }}>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
        style={{
          padding: '10px',
          width: '50%',
          marginRight: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          padding: '10px',
          marginRight: '10px',
          borderRadius: '6px',
        }}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
      </select>

      <button
        onClick={addExpense}
        style={{
          padding: '10px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '500',
        }}
      >
        Add
      </button>
    </div>
  );
}