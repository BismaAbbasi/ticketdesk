
import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './Pages/LoginPage';
import TicketsPage from './Pages/TicketsPage';
import CreateTicketPage from './Pages/CreateTicketPage';
import TicketDetailsPage from './Pages/TicketDetailsPage';
import ProtectedRoute from './routes/ProtectedRoute';
import RoleRoute from './routes/RoleRoute';
import Layout from './components/Layout';

const AdminPage = lazy(() => import('./Pages/AdminPage'));

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/tickets" replace />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/tickets/new" element={<CreateTicketPage />} />
          <Route path="/tickets/:id" element={<TicketDetailsPage />} />
          
          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route
              path="/admin"
              element={
                <Suspense fallback={<div className="container">Loading page...</div>}>
                  <AdminPage />
                </Suspense>
              }
            />
          </Route>
        </Route>
      </Route>

  
      <Route path="*" element={<Navigate to="/tickets" replace />} />
    </Routes>
  );
}