// src/App.jsx
import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Vegetables from "./pages/Vegetables";
import Milk from "./pages/Milk";
import Electrical from "./pages/Electrical"; // Assuming this is a valid import
import Plumbing from "./pages/Plumbing.jsx"; // Assuming this is a valid import
import Cleaning from "./pages/Cleaning.jsx"; // Assuming this is a valid import
import PestControlBooking from "./pages/Pestcontrol.jsx"; // Importing the Pest Control Booking component
import Painting from "./pages/Painting.jsx"; // Assuming this is a valid import 
import Moving from "./pages/Moving.jsx"; // Assuming this is a valid import
import Garbage from "./pages/Garbage.jsx"; // Assuming this is a valid import
import Misc from "./pages/Misc.jsx"; // Assuming this is a valid import\
import Profile from "./pages/Profile.jsx"; // Assuming this is a valid import
import TrollPage from "./pages/TrollPage.jsx"; // Assuming this is a valid import
import SignIn from "./components/Signin.jsx"; // Assuming this is a valid import
import Register from "./components/Register.jsx";
// Pages
import Home from "./pages/Home";

import "./App.css";

// Simple error boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Error caught in boundary:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
          <h2>Something went wrong.</h2>
          <p>{this.state.error?.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <main className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/essentials/vegetables" element={<Vegetables />} />
              <Route path="/essentials/milk" element={<Milk />} />
              <Route path="/services/electrical" element={<Electrical />} />
              <Route path="/services/plumbing" element={<Plumbing />} />
              <Route path="/services/cleaning" element={<Cleaning />} />
             <Route path="/services/pest-control" element={<PestControlBooking />} />
              {/* Add more routes as needed */}
              <Route path="/services/painting" element={<Painting />} />
              <Route path="/services/moving" element={<Moving />} />
              <Route path="/services/garbage" element={<Garbage />} />
              <Route path="/services/misc" element={<Misc />} />
              <Route path="/userpage" element={<Profile />} />
              {/* Add more routes as needed */}
              <Route path="/trollpage" element={<TrollPage />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/register" element={<Register />} />
              {/* Catch-all route for 404 */}

            



              <Route path="*" element={<h2 style={{ textAlign: "center" }}>Page Not Found</h2>} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </Router>
  );
}
