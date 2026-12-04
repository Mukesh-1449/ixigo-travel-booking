
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      <section className="home-hero">
        <h1>Explore the World with IXIGO</h1>
        <p>Your journey begins here. Discover, book and travel!</p>

        <div className="home-buttons">
          <Link to="/flights">Book Flights</Link>
          <Link to="/trains">Book Trains</Link>
          <Link to="/buses">Book Buses</Link>
          <Link to="/hotels">Find Hotels</Link>
        </div>
      </section>

      <section className="destinations">
        <h2>Popular Destinations</h2>

        <div className="destination-cards">
          <div className="destination-card">
            <h3>🏖️ Goa</h3>
            <p>Enjoy beautiful beaches.</p>
          </div>

          <div className="destination-card">
            <h3>🏔️ Manali</h3>
            <p>Experience the mountains.</p>
          </div>

          <div className="destination-card">
            <h3>🕌 Jaipur</h3>
            <p>Explore royal heritage.</p>
          </div>

          <div className="destination-card">
            <h3>🌆 Bangalore</h3>
            <p>Discover the garden city.</p>
          </div>
        </div>
      </section>

      <section className="why-ixigo">
        <h2>Why Choose IXIGO?</h2>
        <p>Easy booking | Multiple travel options | Convenient journeys</p>
      </section>

    </div>
  );
}

export default Home;
