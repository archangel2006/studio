import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md">
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="Logo" className="w-10 h-10"/>
        <h1 className="text-xl font-bold text-primary">Waste2Worth</h1>
      </div>

      <div className="flex gap-6">
      <Link to="/" className="hover:text-primary">Home</Link>
      <Link to="/addfood" className="hover:text-primary">AddFood</Link>
      <Link to="/fooddashboard" className="hover:text-primary">FoodDashboard</Link>
      <Link to="/impact" className="hover:text-primary">Impact</Link>  {/* NEW */}
    </div>


      <div className="flex gap-4">
        <Link to="/register" className="px-4 py-1 bg-primary text-white rounded">SignUp</Link>
        <Link to="/login" className="px-4 py-1 border border-primary text-primary rounded">Login</Link>
      </div>
    </nav>
  );
}
