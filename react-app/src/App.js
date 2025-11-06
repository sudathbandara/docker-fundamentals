import React from 'react';
import './App.css';

import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/api/message")
      .then(res => res.json())
      .then(json => setData(json.message))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React ↔ Node via Docker</h1>
      <p>{data}</p>
    </div>
  );
}

export default App;

