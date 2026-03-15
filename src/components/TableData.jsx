import { useState } from "react";
import "./TableData.css";

export const TableData = () => {
  const [formData, setFormData] = useState({ place: "", name: "", age: 0 });
  const [pplList, setPplList] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetFields = () => {
    setFormData({ place: "", name: "", age: 0 });
  };

  const addPerson = () => {
    setPplList((prev) => [...prev, { id: prev.length + 1, ...formData }]);
    resetFields();
  };

  const removePerson = (id) => {
    setPplList((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="card">
      <h1>Add People to Table</h1>
      <p>Enter Place, Name, and Age, then click Add.</p>
      <form>
        <label htmlFor="name" className="form-input">
          Place
          <input
            type="text"
            name="place"
            placeholder="e.g. Mumbai"
            value={formData.place}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="name" className="form-input">
          Name
          <input
            type="text"
            name="name"
            placeholder="e.g. MS Dhoni"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="age" className="form-input">
          Age
          <input
            type="number"
            name="age"
            placeholder="e.g. 14"
            value={formData.age}
            onChange={handleChange}
          />
        </label>
      </form>
      <button className="btn" onClick={addPerson}>
        Add
      </button>
      <button className="btn" onClick={resetFields}>
        Clear
      </button>
      <br />
      {pplList.length ? (
        <table>
          <thead>
            <tr>
              <th>Place</th>
              <th>Name</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {pplList.map((p) => {
              return (
                <tr key={p.id}>
                  <td>{p.place}</td>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>
                    <button onClick={() => removePerson(p.id)}>Remove</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <p>No entries yet. Add your first row!</p>
      )}
    </div>
  );
};
