import React from "react";
import axios from "axios";
import type { Person } from "../types";

const API_URL = "http://192.168.1.100:5000/api/person";

interface Props {
  persons: Person[];
  refresh: () => void;
}

export default function PersonList({ persons, refresh }: Props) {
  const deletePerson = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    refresh();
  };

  const editPerson = (person: Person) => {
    alert(`Edit ${person.firstname} ${person.lastname}`);
  };

  const viewDetails = (person: Person) => {
    alert(`Details:\nID: ${person.id}\nName: ${person.firstname} ${person.lastname}\nAddress: ${person.address}`);
  };

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Firstname</th>
          <th>Lastname</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {persons.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.firstname}</td>
            <td>{p.lastname}</td>
            <td>
              <button className="edit" onClick={() => editPerson(p)}>Edit</button>
              <button className="delete" onClick={() => deletePerson(p.id)}>Delete</button>
              <button className="details" onClick={() => viewDetails(p)}>Details</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
