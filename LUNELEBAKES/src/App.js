// App.js
import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext'; // Updated import path
import ThemeToggle from './components/ThemeToggle';
import Home from './components/Home';
import About from './components/About';
import OurStory from './components/OurStory';
import ContactUs from './components/ContactUs';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Product from './components/Product';
import Profile from './components/Profile';
import OrderHistory from './components/OrderHistory';
import Help from './components/Help';
import CardDetails from './components/CardDetails';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ThemeToggle />
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/sign-in" element={<Signin />} />
          <Route path="/sign-up" element={<Signup />} />
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/order-history" element={<OrderHistory />} />
          <Route path="/help" element={<Help />} />
          <Route path="/card-details" element={<CardDetails />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;