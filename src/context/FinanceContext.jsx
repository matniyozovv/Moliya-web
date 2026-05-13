import React, { createContext, useContext, useReducer, useEffect } from 'react';

const FinanceContext = createContext();

const initialState = {
  expenses: [],
  budget: 5000, // Default budget in USD
  currency: 'USD', // Default currency
  user: {
    name: 'Foydalanuvchi',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  },
  notifications: [],
};

function financeReducer(state, action) {
  switch (action.type) {
    case 'ADD_EXPENSE':
      const newExpenses = [action.payload, ...state.expenses];
      localStorage.setItem('moliya_expenses', JSON.stringify(newExpenses));
      return { ...state, expenses: newExpenses };
    case 'DELETE_EXPENSE':
      const filteredExpenses = state.expenses.filter(e => e.id !== action.payload);
      localStorage.setItem('moliya_expenses', JSON.stringify(filteredExpenses));
      return { ...state, expenses: filteredExpenses };
    case 'SET_BUDGET':
      localStorage.setItem('moliya_budget', action.payload);
      return { ...state, budget: action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications].slice(0, 5) };
    case 'LOAD_STORAGE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  useEffect(() => {
    const savedExpenses = localStorage.getItem('moliya_expenses');
    const savedBudget = localStorage.getItem('moliya_budget');
    
    if (savedExpenses || savedBudget) {
      dispatch({
        type: 'LOAD_STORAGE',
        payload: {
          expenses: savedExpenses ? JSON.parse(savedExpenses) : [],
          budget: savedBudget ? parseFloat(savedBudget) : 5000,
        }
      });
    }
  }, []);

  return (
    <FinanceContext.Provider value={{ state, dispatch }}>
      {children}
    </FinanceContext.Provider>
  );
}

export const useFinance = () => useContext(FinanceContext);
