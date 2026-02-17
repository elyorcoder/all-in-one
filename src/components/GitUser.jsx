import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Git.css";
const GitUser = () => {
  const [name, setName] = useState("meta");
  const [data, setData] = useState(null);
  //   useEffect(() => {
  //     axios.get(api).then((data) => setData(data?.data?.Search));
  //   }, [api]);
  const costomName = (e) => {
    const item = e.target.value;
    setName(item);
    costomSearch(item);
    console.log(item);
  };
  const costomSearch = (name) => {
    axios.get(`https://api.github.com/users/${name}`).then((data) => {
      setData(data?.data);
      console.log(data?.data);
    });
  };
  return (
    <div>
      <div className="div">
        <input
          type="search"
          className="search"
          placeholder="Write movie name"
          value={name}
          onChange={costomName}
        />
      </div>
      <div>
        <div className="cards">
          {data ? (
            <div className="card">
              <img width="120" src={data.avatar_url} alt={data.login} />
              <div className="mini">
                <h2 className="p2">User-name: {data.login}</h2>
                <p className="p">Repositories: {data.public_repos}</p>
                <p className="p">
                  Created-Date: {data.created_at.slice(0, 10)}
                </p>
              </div>
            </div>
          ) : (
            "Loading . . . ."
          )}
        </div>
      </div>
    </div>
  );
};

export default GitUser;
