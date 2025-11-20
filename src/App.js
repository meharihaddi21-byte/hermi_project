// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom';

// Import Components
import NavBar from './components/Navbar';

// Import Pages
import Home from './pages/Home';
import UserListPage from './pages/UserListPage';

// --- Updated Wrapper Component for Conditional Logic ---
const AppContent = () => {

    return (
        <>
            {/* 1. NavBar is placed here so it renders on every route */}
            <NavBar />

            {/* 2. Routes defines which component to render for a given path */}
            <div className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/profiles/:genderType" element={<UserListPage/>} />
                </Routes>
            </div>

        </>
    );
};

function App() {
    return (
        // BrowserRouter must wrap everything that uses routing context (like useLocation)
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;