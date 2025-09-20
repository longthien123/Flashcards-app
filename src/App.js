import React, { useState, useEffect } from "react";
import FlashcardList from "./components/FlashcardList";
import Quiz from "./components/Quiz";
import "./App.css";

function App() {
  const [cards, setCards] = useState([]);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");

  // Lấy thẻ từ backend
  useEffect(() => {
    fetch("http://localhost:5000/cards")
      .then(res => res.json())
      .then(data => setCards(data))
      .catch(err => console.error("Lỗi khi fetch cards:", err));
  }, []);

  // Thêm thẻ
  const addCard = async () => {
    if (!front || !back) return;
    const res = await fetch("http://localhost:5000/cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ front, back }),
    });
    const newCard = await res.json();
    setCards([...cards, newCard]);
    setFront("");
    setBack("");
  };

  // Xóa thẻ
  const deleteCard = async (id) => {
    await fetch(`http://localhost:5000/cards/${id}`, { method: "DELETE" });
    setCards(cards.filter(c => c.id !== id));
  };

  return (
    <div className="app">
      <h1>📚 Flashcards App</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Mặt trước (câu hỏi)"
          value={front}
          onChange={(e) => setFront(e.target.value)}
        />
        <input
          type="text"
          placeholder="Mặt sau (đáp án)"
          value={back}
          onChange={(e) => setBack(e.target.value)}
        />
        <button onClick={addCard}>➕ Thêm</button>
      </div>

      <FlashcardList cards={cards} deleteCard={deleteCard} />

      <Quiz cards={cards} />
    </div>
  );
}

export default App;
