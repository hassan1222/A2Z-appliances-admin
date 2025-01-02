import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './pages/Login/login';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard/dashboard';
import AddBlog from './pages/Blogs/AddBlog';
import Layout from '../src/Layout/AdminDashboard';
import UpdateBlog from './pages/Blogs/UpdateBlog';
import BlogList from './pages/Blogs/Blogs'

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
                <Layout>
                <BlogList />
                </Layout>
            </ProtectedRoute>
          }
        />
      <Route
          path="/addblog"
          element={
            <ProtectedRoute>
              <Layout>
              <AddBlog/>
             </Layout>
            </ProtectedRoute>
          }
        />

<Route
          path="/update/:id"
          element={
            <ProtectedRoute>
              <Layout>
              <UpdateBlog/>
             </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
