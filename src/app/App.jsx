import React from 'react';
import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
export default function App() {
    return (<Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />}/>
        {/* Add more admin routes here later */}
      </Route>
    </Routes>);
}
