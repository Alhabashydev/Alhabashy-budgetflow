import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { BudgetAppProvider } from './hooks/useBudgetApp';
import { App } from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <BudgetAppProvider>
        <App />
      </BudgetAppProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
