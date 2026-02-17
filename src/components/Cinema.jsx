import React, { useEffect, useState } from "react";
import "../styles/Cinema.css";
import axios from "axios";

const App = () => {
  const [name, setName] = useState("hello");
  const [data, setData] = useState([]);

  const api = `https://www.omdbapi.com/?s=panda&apikey=c65fcde9`;

  useEffect(() => {
    axios.get(api).then((res) => setData(res?.data?.Search));
  }, null);

  const costomName = (e) => {
    const item = e.target.value;
    setName(item);
    costomSearch(item);
  };

  const costomSearch = (name) => {
    axios
      .get(`https://www.omdbapi.com/?s=${name}&apikey=c65fcde9`)
      .then((res) => {
        setData(res?.data?.Search);
      });
  };

  return (
    <div>
      <div className="cinema-wrapper">
        <input
          type="search"
          className="cinema-search"
          placeholder="Write movie name"
          value={name}
          onChange={costomName}
        />
      </div>

      <div className="cinema-cards">
        {data?.length > 0 ? (
          data.map((item) => (
            <div className="cinema-card" key={item.imdbID}>
              <img
                width="300"
                height="450"
                src={item.Poster}
                alt={item.Title}
              />
              <h2>{item.Title}</h2>
              <p>{item.Year}</p>
              <p>{item.imdbID}</p>
            </div>
          ))
        ) : (
          <p className="cinema-load">Loading...</p>
        )}
      </div>
    </div>
  );
};

export default App;
