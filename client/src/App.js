import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './pages/Login/login';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard/dashboard';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
          {/*    <DashboardLayout>*/}
                <Dashboard />
             {/*   </DashboardLayout> */}

            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
