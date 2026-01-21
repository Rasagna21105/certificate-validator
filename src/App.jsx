import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import LoginForm from "./pages/LoginForm";
import UniversityLogin from './pages/UniversityLogin';
import StudentLogin from './pages/StudentLogin';
import VerifierLogin from './pages/VerifierLogin';
import IssuerDashboard from './pages/IssuerDashboard';
import StudentDashboard from './pages/StudentDashboard';
import VerifierDashboard from './pages/VerifierDashboard';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Login />} />

            {/* Login pages */}
            <Route path="login/university" element={<UniversityLogin />} />
            <Route path="login/student" element={<StudentLogin />} />
            <Route path="/login/:role" element={<LoginForm />} />
            <Route path="login/verifier" element={<VerifierLogin />} />

            {/* Dashboards */}
            <Route path="university" element={<IssuerDashboard />} />
            <Route path="student" element={<StudentDashboard />} />
            <Route path="verifier" element={<VerifierDashboard />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
