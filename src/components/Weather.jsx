import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Weather.css";

const Weather = () => {
  const [name, setName] = useState("Tashkent");
  const [data, setData] = useState(null);

  useEffect(() => {
    searchWeather(name);
  }, null);

  const costomName = (e) => {
    const item = e.target.value;
    setName(item);
    searchWeather(item);
  };

  const searchWeather = (name) => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${name}&units=metric&appid=c67e3943b1537eb384b2ac2193719538`
      )
      .then((res) => {
        setData(res?.data);
      });
  };

  return (
    <>
      <div className="weath-wrapper">
        <input
          type="search"
          className="weath-search"
          placeholder="Write country name"
          value={name}
          onChange={costomName}
        />
      </div>

      <div className="weath-cards">
        {data ? (
          <div className="weath-card">
            <p className="weath-city">{data.name}</p>
            <h2 className="weath-temp">{data.main.temp}°C</h2>
            <h3 className="weath-status">{data.weather[0].main}</h3>
          </div>
        ) : (
          <p className="weath-status">Loading...</p>
        )}
      </div>
    </>
  );
};

export default Weather;
