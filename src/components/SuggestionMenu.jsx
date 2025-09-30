import React from "react";

function SuggestionMenu({ suggestions, handleSuggestionClick }) {
  if (suggestions.length === 0) return null;
  console.log(suggestions);
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        width: "100%",
        color: "black",
        background: "white",
        border: "1px solid #ddd",
        borderRadius: "6px",
        position: "absolute",
        left: 0,
        zIndex: 1000,
        boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
        maxHeight: "200px",
        overflowY: "auto",
      }}
    >
      {suggestions.map((city, index) => (
        <li
          key={index}
          onClick={() => handleSuggestionClick(city)}
          style={{
            padding: "10px 12px",
            cursor: "pointer",
            borderBottom: "1px solid #eee",
            alignItems: "start",
            display: "flex",
          }}
        >
          {city.name}, {city.country}, {city.state}
        </li>
      ))}
    </ul>
  );
}

export default SuggestionMenu;
