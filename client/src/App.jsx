import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Register from './pages/Register';
import BusinessDetails from './pages/BusinessDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';

import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

import HomeVariant1 from './pages/HomeVariant1';
import HomeVariant2 from './pages/HomeVariant2';
import HomeVariant3 from './pages/HomeVariant3';

import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBusinesses from './pages/admin/AdminBusinesses';
import AdminUsers from './pages/admin/AdminUsers';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />

            <Route path="signup" element={<Signup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="v1" element={<HomeVariant1 />} />
            <Route path="v2" element={<HomeVariant2 />} />
            <Route path="v3" element={<HomeVariant3 />} />
            <Route path="register" element={<Register />} />
            <Route path="business/:id" element={<BusinessDetails />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="businesses" element={<AdminBusinesses />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
