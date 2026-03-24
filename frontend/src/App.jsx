import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AdminAuthProvider } from './context/AdminAuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import LandingPage from './routes/LandingPage';
import Booking from './routes/Booking';
import AIChat from './routes/AIChat';
import AdminLogin from './routes/Admin/Login';
import AdminDashboard from './routes/Admin/Dashboard';
import AdminTrainers from './routes/Admin/Trainers';
import AdminClasses from './routes/Admin/gym_class';
import AdminMemberships from './routes/Admin/Memberships';
import ProtectedAdminRoute from './components/common/ProtectedAdminRoute';

function App() {
  return (
    <Router>
      <AdminAuthProvider>
        <Navbar />
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>} />
          <Route path="/admin/trainers" element={<ProtectedAdminRoute><AdminTrainers /></ProtectedAdminRoute>} />
          <Route path="/admin/classes" element={<ProtectedAdminRoute><AdminClasses /></ProtectedAdminRoute>} />
          <Route path="/admin/memberships" element={<ProtectedAdminRoute><AdminMemberships /></ProtectedAdminRoute>} />
        </Routes>
        <Footer />
      </AdminAuthProvider>
    </Router>
  );
}

export default App;