import React, { useEffect, useMemo, useState } from "react";
function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <div>
        <p className="eyebrow">Industry 4.0 Dashboard</p>
        <h1>Smart Factory Monitoring Dashboard</h1>
        <p className="subtext">Live machine health, production, and alerts in one screen</p>
      </div>

      <button className="theme-button" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}

export default Header;