import React, { useEffect, useMemo, useState } from "react";
function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search-input"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search by machine name, function, or status"
    />
  );
}

export default SearchBar;