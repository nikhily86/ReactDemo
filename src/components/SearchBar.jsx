import { useState, useEffect } from "react";

function SearchBar({ setSearch }) {

  const [value, setValue] = useState("");

  useEffect(() => {

    const timer = setTimeout(() => {
      setSearch(value);
    }, 300);

    return () => clearTimeout(timer);

  }, [value]);

  return (

    <div style={{ marginBottom: "10px" }}>
      <input
        type="text"
        placeholder="Search by name or email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>

  );

}

export default SearchBar;