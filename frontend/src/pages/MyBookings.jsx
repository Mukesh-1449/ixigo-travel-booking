
import { useEffect, useState } from "react";
import { supabase } from "../supabase";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("Loading bookings...");

  const fetchBookings = async () => {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      setBookings([]);
      setMessage("Please login to view your bookings.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        headers: {
          Authorization: `Bearer ${session.access_token}`
        }
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.error);

      setBookings(result);
      setMessage(result.length === 0 ? "No bookings found yet." : "");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking request?"
    );

    if (!confirmDelete) return;

    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      setMessage("Please login first.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${session.access_token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok) throw new Error(result.error);

      setMessage("Booking request deleted successfully!");
      fetchBookings();
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="travel-page">
      <h1>🎫 My Bookings</h1>
      <p>View and manage your travel requests.</p>

      {message && <p>{message}</p>}

      <div className="booking-list">
        {bookings.map((booking) => (
          <div className="card" key={booking.id}>
            <h2>{booking.travel_type}</h2>

            <h3>
              {booking.from_location} → {booking.to_location}
            </h3>

            <p>📅 Travel Date: {booking.travel_date}</p>

            <p>
              <strong>Status:</strong> Request Saved
            </p>

            <button onClick={() => deleteBooking(booking.id)}>
              Delete Request
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;
