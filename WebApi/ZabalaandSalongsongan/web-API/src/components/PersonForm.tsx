import React, { useState } from "react";
import axios from "axios";
import type { Person } from "../types";

const API_URL = "http://192.168.1.100:5000/api/person";

interface Props {
  refresh: () => void;
}

export default function PersonForm({ refresh }: Props) {
  const [form, setForm] = useState<Partial<Person>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const addPerson = async () => {
    await axios.post(API_URL, form);
    refresh();
  };

  const updatePerson = async () => {
    if (!form.id) return;
    await axios.put(`${API_URL}/${form.id}`, form);
    refresh();
  };

  return (
    <div className="form-section">
      <input name="id" placeholder="ID" value={form.id || ""} onChange={handleChange}/>
      <input name="firstname" placeholder="Firstname" value={form.firstname || ""} onChange={handleChange}/>
      <input name="lastname" placeholder="Lastname" value={form.lastname || ""} onChange={handleChange}/>
      <input name="address" placeholder="Address" value={form.address || ""} onChange={handleChange}/>
      <button className="update" onClick={updatePerson}>Update</button>
      <button className="addperson" onClick={addPerson}>Add Person</button>
    </div>
  );
}
