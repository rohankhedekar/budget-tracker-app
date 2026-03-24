import React, { useState } from 'react';
import ExpenseInput from './components/ExpenseInput';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import { useLocalStorage } from './components/hooks/useLocalStorage';

export type Expense = {
  id: number;
  amount: number;
  category: string;
  date: string;
};

export default function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const addExpense = () => {
    if (!amount || Number(amount) <= 0) return;

    const newExpense: Expense = {
      id: Date.now(),
      amount: Number(amount),
      category,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([newExpense, ...expenses]);
    setAmount('');
  };

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
    <div
      style={{
        fontFamily: 'Inter, system-ui, Arial',
        minHeight: '100vh',
        background: '#f4f6f8',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          width: '420px',
        }}
      >
        <h1 style={{ textAlign: 'center' }}>💰 Expense Tracker</h1>

        <p style={{ textAlign: 'center', color: '#777', marginBottom: '20px' }}>
          Track your daily spending smartly
        </p>

        <ExpenseInput
          amount={amount}
          setAmount={setAmount}
          category={category}
          setCategory={setCategory}
          addExpense={addExpense}
        />

        <Summary expenses={expenses} />

        {expenses.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>
            No expenses added yet
          </p>
        ) : (
          <ExpenseList
            expenses={expenses}
            deleteExpense={deleteExpense}
          />
        )}
      </div>
    </div>
  );
}