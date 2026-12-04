
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import { supabase } from "./supabase";

import Home from "./pages/Home";
import Flights from "./pages/Flights";
import Trains from "./pages/Trains";
import Buses from "./pages/Buses";
import Hotels from "./pages/Hotels";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
    }
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <h1>ixigo<span>.</span></h1>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/flights">Flights</Link>
          <Link to="/trains">Trains</Link>
          <Link to="/buses">Buses</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/my-bookings">My Bookings</Link>

          {user ? (
            <>
              {user ? (
  <button onClick={handleLogout}>Logout</button>
) : (
  <Link to="/login">Login</Link>
)}
              
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/trains" element={<Trains />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <footer>
        © 2026 IXIGO Travel Booking. All Rights Reserved.
      </footer>
    </BrowserRouter>
  );
}

export default App;
