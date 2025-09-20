import React, { useState } from "react";

function Flashcard({ card, deleteCard }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`flashcard ${flipped ? "flipped" : ""}`}
      onClick={() => setFlipped(!flipped)}
    >
      <div className="front">{card.front}</div>
      <div className="back">
        {card.back}
        {flipped && (
          <button className="delete-btn" onClick={(e) => { 
            e.stopPropagation(); 
            deleteCard(card.id); 
          }}>
            ✖
          </button>
        )}
      </div>
    </div>
  );
}

export default Flashcard;
