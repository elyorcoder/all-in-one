import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/University.css";

const University = () => {
  const [name, setName] = useState("turkiye");
  const [data, setData] = useState(null);

  useEffect(() => {
    searchUniversity(name);
  }, null);

  const costomName = (e) => {
    const item = e.target.value;
    setName(item);
    searchUniversity(item);
  };

  const searchUniversity = (country) => {
    axios
      .get(`http://universities.hipolabs.com/search?country=${country}`)
      .then((res) => {
        setData(res?.data[0]); 
      });
  };

  return (
    <div className="uni-container">
      <div className="uni-wrapper">
        <input
          type="search"
          className="uni-search"
          placeholder="Write country name"
          value={name}
          onChange={costomName}
        />
      </div>

      <div className="uni-cards">
        {data ? (
          <div className="uni-card">
            <p className="uni-country">{data.country}</p>
            <h2 className="uni-name">{data.name}</h2>
          </div>
        ) : (
          <p className="uni-load">Loading...</p>
        )}
      </div>
    </div>
  );
};

export default University;