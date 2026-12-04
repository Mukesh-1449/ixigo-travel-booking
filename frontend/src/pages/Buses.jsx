
import { useState } from "react";
import { supabase } from "../supabase";

function Buses() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [buses, setBuses] = useState([]);
  const [message, setMessage] = useState("");

  const busImage =
    "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600";

  const searchBuses = () => {
    if (!from || !to || !date) {
      setMessage("Please fill all details!");
      return;
    }

    setMessage("");

    setBuses([
      {
        id: 1,
        operator: "Orange Travels",
        type: "AC Sleeper",
        time: "09:00 PM - 06:00 AM",
        duration: "9h",
        price: 1200,
        image: busImage
      },
      {
        id: 2,
        operator: "VRL Travels",
        type: "AC Seater",
        time: "08:00 PM - 05:30 AM",
        duration: "9h 30m",
        price: 950,
        image: busImage
      },
      {
        id: 3,
        operator: "SRS Travels",
        type: "Non-AC Sleeper",
        time: "10:00 PM - 07:00 AM",
        duration: "9h",
        price: 800,
        image: busImage
      }
    ]);
  };

  const selectBus = async (bus) => {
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
          travel_type: `Buses - ${bus.operator}`,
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
        `${bus.operator} booking request saved successfully!`
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="travel-page">
      <h1>🚌 Book Bus Tickets</h1>
      <p>Find comfortable buses for your journey.</p>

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

        <button onClick={searchBuses}>
          Search Buses
        </button>
      </div>

      {message && <p>{message}</p>}

      <div className="booking-list">
        {buses.map((bus) => (
          <div className="card" key={bus.id}>
            <img
              src={bus.image}
              alt={bus.operator}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600";
              }}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h2>🚌 {bus.operator}</h2>
            <p>Bus Type: {bus.type}</p>
            <h3>{from} → {to}</h3>
            <p>Time: {bus.time}</p>
            <p>Duration: {bus.duration}</p>
            <h2>₹{bus.price}</h2>

            <button onClick={() => selectBus(bus)}>
              Select Bus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Buses;
