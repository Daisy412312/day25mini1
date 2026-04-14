import { useState } from "react";
import "./styles.css";

function SearchList() {
  const names = ["Daisy", "Jose", "Banu", "Sathya", "Vino", "Sureka"];
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNames = names.filter(name =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Search names..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <ul className="name-list">
        {filteredNames.map((name, index) => (
          <li key={index} className="name-item">{name}</li>
        ))}
        {filteredNames.length === 0 && <li className="no-item">No names found</li>}
      </ul>
    </div>
  );
}

export default SearchList;