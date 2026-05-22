import { BrowserRouter, Route, Routes } from 'react-router';
import RootLayout from './layouts/root/RootLayout';
import Dashboard from './features/dashboard/Dashboard';
import Transactions from './features/transactions/Transactions';
import { ThemeProvider } from './context/providers/ThemeProvider';
import Accounts from './features/accounts/Accounts';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path='/' element={<Dashboard />} />
            <Route path='/transactions' element={<Transactions />} />
            <Route path='/accounts' element={<Accounts />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
