
import { useState } from "react";
import { supabase } from "../supabase";

function Flights() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState("");

  const flightImage =
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600";

  const searchFlights = () => {
    if (!from || !to || !date) {
      setMessage("Please fill all details!");
      return;
    }

    setMessage("");

    setFlights([
      {
        id: 1,
        airline: "IndiGo",
        time: "06:00 AM - 08:45 AM",
        duration: "2h 45m",
        price: 4500,
        image: flightImage
      },
      {
        id: 2,
        airline: "Air India",
        time: "09:30 AM - 12:15 PM",
        duration: "2h 45m",
        price: 5200,
        image: flightImage
      },
      {
        id: 3,
        airline: "Akasa Air",
        time: "02:00 PM - 04:40 PM",
        duration: "2h 40m",
        price: 3900,
        image: flightImage
      }
    ]);
  };

  const selectFlight = async (flight) => {
    const {
      data: { session }
    } = await supabase.auth.getSession();

    if (!session) {
      setMessage("Please login before booking!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          travel_type: `Flights - ${flight.airline}`,
          from_location: from,
          to_location: to,
          travel_date: date
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error);
      }

      setMessage(
        `${flight.airline} booking request saved successfully!`
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="travel-page">
      <h1>✈️ Book Flight Tickets</h1>
      <p>Find the best flights for your journey.</p>

      <div className="travel-form">
        <input
          placeholder="From City"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          placeholder="To City"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={searchFlights}>
          Search Flights
        </button>
      </div>

      {message && <p>{message}</p>}

      <div className="booking-list">
        {flights.map((flight) => (
          <div className="card" key={flight.id}>
            <img
              src={flight.image}
              alt={flight.airline}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1506947411487-a56738267384?w=600";
              }}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h2>✈️ {flight.airline}</h2>
            <h3>{from} → {to}</h3>
            <p>Time: {flight.time}</p>
            <p>Duration: {flight.duration}</p>
            <h2>₹{flight.price}</h2>

            <button onClick={() => selectFlight(flight)}>
              Select Flight
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flights;
