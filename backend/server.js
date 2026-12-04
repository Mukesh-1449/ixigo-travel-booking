
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { supabase } from "./supabase.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("IXIGO Backend is running!");
});

// Verify logged-in user
const verifyUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "Please login first."
      });
    }

    const token = authHeader.split(" ")[1];

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        error: "Invalid or expired login session."
      });
    }

    req.user = data.user;
    next();

  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

// Add booking for logged-in user
app.post("/api/bookings", verifyUser, async (req, res) => {
  try {
    const {
      travel_type,
      from_location,
      to_location,
      travel_date
    } = req.body;

    const { data, error } = await supabase
      .from("bookings")
      .insert([{
        travel_type,
        from_location,
        to_location,
        travel_date,
        user_id: req.user.id
      }])
      .select();

    if (error) throw error;

    res.status(201).json({
      message: "Booking saved successfully!",
      data
    });

  } catch (error) {
    console.error("Booking error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// Get only the logged-in user's bookings
app.get("/api/bookings", verifyUser, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("user_id", req.user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json(data);

  } catch (error) {
    console.error("Fetch error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// Delete only the logged-in user's booking
app.delete("/api/bookings/:id", verifyUser, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .delete()
      .eq("id", req.params.id)
      .eq("user_id", req.user.id)
      .select();

    if (error) throw error;

    if (!data || data.length === 0) {
      return res.status(404).json({
        error: "Booking not found."
      });
    }

    res.json({
      message: "Booking deleted successfully!"
    });

  } catch (error) {
    console.error("Delete error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(5000, () => {
  console.log("IXIGO Backend running on http://localhost:5000");
});
