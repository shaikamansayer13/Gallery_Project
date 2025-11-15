import React, { useState } from "react";

const Card = ({ elem }) => {
  const [reaction, setReaction] = useState(null);
  // reaction = "up" or "down" or null

  return (
    <div className="photo-card">
      <a href={elem.url} target="_blank" rel="noreferrer">
        <img className="photo" src={elem.download_url} alt={elem.author} />
      </a>

      <p className="author">{elem.author}</p>

      <div className="reaction-box">
        <button
          className={`up-btn ${reaction === "up" ? "active-up" : ""}`}
          onClick={() => setReaction(reaction === "up" ? null : "up")}
        >
          👍
        </button>

        <button
          className={`down-btn ${reaction === "down" ? "active-down" : ""}`}
          onClick={() => setReaction(reaction === "down" ? null : "down")}
        >
          👎
        </button>
      </div>
    </div>
  );
};

export default Card;
