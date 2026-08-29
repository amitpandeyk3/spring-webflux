import { Navigate, Route, Routes } from 'react-router-dom';
import CustomersPage from './features/customers/CustomersPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/customers" replace />} />
      <Route path="/customers" element={<CustomersPage />} />
    </Routes>
  );
}
