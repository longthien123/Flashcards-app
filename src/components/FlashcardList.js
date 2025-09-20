import React, { useState } from "react";
import Flashcard from "./Flashcard";

const PAGE_SIZE = 14;

function FlashcardList({ cards, deleteCard }) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(cards.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const currentCards = cards.slice(start, end);

  return (
    <>
      <div className="cards">
        {currentCards.map((card) => (
          <Flashcard key={card.id} card={card} deleteCard={deleteCard} />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(page - 1)} disabled={page === 0}>Trước</button>
          <span style={{margin: '0 12px'}}>Trang {page + 1} / {totalPages}</span>
          <button onClick={() => setPage(page + 1)} disabled={page === totalPages - 1}>Sau</button>
        </div>
      )}
    </>
  );
}

export default FlashcardList;
