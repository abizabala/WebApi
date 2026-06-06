import React, { useState, useEffect } from "react";
import axios from "axios";
import PersonForm from "./components/PersonForm";
import PersonList from "./components/PersonList";
import type { Person } from "./types";
import "./App.css";

const API_URL = "http://192.168.1.100:5000/api/person";

function App() {
  const [persons, setPersons] = useState<Person[]>([]);

  const refresh = async () => {
    const res = await axios.get(API_URL);
    setPersons(res.data);
  };

  useEffect(() => { refresh(); }, []);

  return (
    <div className="dashboard">
      <header className="navbar">DASHBOARD</header>
    
      <PersonForm refresh={refresh} />
      <h2 className="subheader">Person Table</h2>

      <div className="table-container">
        <PersonList persons={persons} refresh={refresh} />
      </div>
    </div>
  );
}

export default App;
