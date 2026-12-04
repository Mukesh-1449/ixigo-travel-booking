
import { useState } from "react";
import { supabase } from "../supabase";

function Trains() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState([]);
  const [message, setMessage] = useState("");

  const trainImage =
    "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600";

  const searchTrains = () => {
    if (!from || !to || !date) {
      setMessage("Please fill all details!");
      return;
    }

    setMessage("");

    setTrains([
      {
        id: 1,
        name: "Chennai Express",
        number: "12615",
        time: "06:00 AM - 12:30 PM",
        duration: "6h 30m",
        price: 650,
        image: trainImage
      },
      {
        id: 2,
        name: "Superfast Express",
        number: "12603",
        time: "09:15 AM - 03:45 PM",
        duration: "6h 30m",
        price: 850,
        image: trainImage
      },
      {
        id: 3,
        name: "Intercity Express",
        number: "12609",
        time: "04:00 PM - 10:00 PM",
        duration: "6h",
        price: 500,
        image: trainImage
      }
    ]);
  };

  const selectTrain = async (train) => {
    const { data: { session } } = await supabase.auth.getSession();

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
          travel_type: `Trains - ${train.name}`,
          from_location: from,
          to_location: to,
          travel_date: date
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error);
      }

      setMessage(`${train.name} booking request saved successfully!`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="travel-page">
      <h1>🚆 Book Train Tickets</h1>
      <p>Find comfortable trains for your journey.</p>

      <div className="travel-form">
        <input
          placeholder="From Station"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          placeholder="To Station"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={searchTrains}>Search Trains</button>
      </div>

      {message && <p>{message}</p>}

      <div className="booking-list">
        {trains.map((train) => (
          <div className="card" key={train.id}>
            <img
              src={train.image}
              alt={train.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600";
              }}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h2>🚆 {train.name}</h2>
            <p>Train Number: {train.number}</p>
            <h3>{from} → {to}</h3>
            <p>Time: {train.time}</p>
            <p>Duration: {train.duration}</p>
            <h2>₹{train.price}</h2>

            <button onClick={() => selectTrain(train)}>
              Select Train
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Trains;
