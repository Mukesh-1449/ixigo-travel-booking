
import { useState } from "react";
import { supabase } from "../supabase";

function Hotels() {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [hotels, setHotels] = useState([]);
  const [message, setMessage] = useState("");

  const fallbackImage =
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600";

  const searchHotels = () => {
    if (!destination || !checkIn || !checkOut || !guests) {
      setMessage("Please fill all details!");
      return;
    }

    if (checkOut <= checkIn) {
      setMessage("Check-out must be after check-in!");
      return;
    }

    if (Number(guests) < 1) {
      setMessage("Please enter at least one guest!");
      return;
    }

    setMessage("");

    setHotels([
      {
        id: 1,
        name: "Grand Palace Hotel",
        location: destination,
        rating: 4.8,
        price: 3500,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
      },
      {
        id: 2,
        name: "Luxury Stay Resort",
        location: destination,
        rating: 4.6,
        price: 5000,
        image:
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600"
      },
      {
        id: 3,
        name: "Comfort Inn",
        location: destination,
        rating: 4.3,
        price: 2200,
        image:
          "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"
      }
    ]);
  };

  const selectHotel = async (hotel) => {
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
          travel_type: `Hotels - ${hotel.name}`,
          from_location: destination,
          to_location: `${guests} Guest(s)`,
          travel_date: checkIn
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error);
      }

      setMessage(
        `${hotel.name} booking request saved successfully!`
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="travel-page">
      <h1>🏨 Discover Hotels</h1>
      <p>Find your perfect stay with IXIGO.</p>

      <div className="travel-form">
        <input
          placeholder="Enter Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <label>Check-in</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />

        <label>Check-out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />

        <input
          type="number"
          min="1"
          placeholder="Guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />

        <button onClick={searchHotels}>
          Search Hotels
        </button>
      </div>

      {message && <p>{message}</p>}

      <div className="booking-list">
        {hotels.map((hotel) => (
          <div className="card" key={hotel.id}>
            <img
              src={hotel.image}
              alt={hotel.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackImage;
              }}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h2>{hotel.name}</h2>
            <p>📍 {hotel.location}</p>
            <p>⭐ {hotel.rating}/5</p>
            <h2>₹{hotel.price} / night</h2>

            <button onClick={() => selectHotel(hotel)}>
              Select Hotel
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Hotels;
