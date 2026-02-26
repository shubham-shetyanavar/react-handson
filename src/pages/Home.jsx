// src/pages/Home.jsx
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import Button from "../components/Button.jsx";

const INITIAL_ITEMS = ["React", "Node.js", "Express", "MongoDB"];

function Home() {
  const [count, setCount] = useState(0);
  const [showText, setShowText] = useState(true);
  const [search, setSearch] = useState("");
  const [items] = useState(INITIAL_ITEMS);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=18.52&longitude=73.86&current_weather=true",
        );
        const data = await res.json();
        setWeather(data.current_weather);
      } catch (err) {
        console.error(err);
      }
    }
    fetchWeather();
  }, []);

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <Header
        title="Home"
        subtitle="Interactive components: counter, toggle, search, API fetch"
      />

      <div className="card">
        <h2 className="card-title">Counter</h2>
        <div className="card-row">
          <Button onClick={() => setCount((c) => c + 1)}>Increment</Button>
          <span className="text-muted">Count: {count}</span>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Show / Hide Text</h2>
        <div className="card-row">
          <Button onClick={() => setShowText((v) => !v)}>
            {showText ? "Hide" : "Show"}
          </Button>
        </div>
        {showText && (
          <p className="text-muted" style={{ marginTop: "0.7rem" }}>
            This text can be toggled.
          </p>
        )}
      </div>

      <div className="card">
        <h2 className="card-title">Search Filter</h2>
        <input
          type="text"
          className="input"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="chip-list">
          {filteredItems.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Weather (API Data)</h2>
        {weather ? (
          <div className="weather-row">
            <span>Temp: {weather.temperature}°C</span>
            <span>Wind: {weather.windspeed} km/h</span>
          </div>
        ) : (
          <p className="text-muted">Loading weather...</p>
        )}
      </div>
    </div>
  );
}

export default Home;
