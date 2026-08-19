import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AdminLogin from './pages/AdminLogin';
import AdminProtectedRoute from '@/components/AdminProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminSettings from './pages/admin/AdminSettings';
import AdminPix from './pages/admin/AdminPix';
import AdminNeeds from './pages/admin/AdminNeeds';
import AdminGallery from './pages/admin/AdminGallery';
import AdminTeam from './pages/admin/AdminTeam';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route element={<AdminProtectedRoute />}>
                    <Route element={<AdminLayout />}>
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/admin/settings" element={<AdminSettings />} />
                        <Route path="/admin/pix" element={<AdminPix />} />
                        <Route path="/admin/needs" element={<AdminNeeds />} />
                        <Route path="/admin/gallery" element={<AdminGallery />} />
                        <Route path="/admin/team" element={<AdminTeam />} />
                    </Route>
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
