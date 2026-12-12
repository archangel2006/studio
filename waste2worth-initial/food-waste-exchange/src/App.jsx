import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { FoodProvider } from "./context/FoodContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddFood from "./pages/AddFood";
import FoodDashboard from "./pages/FoodDashboard";
import FoodDetail from "./pages/FoodDetail";
import Impact from "./pages/Impact";



export default function App() {
  return (
    <AuthProvider>
      <FoodProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/addfood" element={<AddFood />} />
            <Route path="/fooddashboard" element={<FoodDashboard />} />
            <Route path="/food/:id" element={<FoodDetail />} />
            <Route path="/impact" element={<Impact />} />
            
          </Routes>
          <Footer />
        </Router>
      </FoodProvider>
    </AuthProvider>
  );
}
