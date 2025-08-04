import React from "react";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search by name or symbol..."
      className="w-full p-2 mb-4 rounded bg-gray-700 text-white placeholder-gray-400"
    />
  );
};

export default SearchBar;
