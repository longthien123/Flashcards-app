import React, { useState, useEffect } from "react";

function Quiz({ cards }) {
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState([]);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [order, setOrder] = useState([]);

  useEffect(() => {
    if (cards.length < 2) {
      setChoices([]);
      setOrder([]);
      return;
    }
    // Khởi tạo thứ tự random khi bắt đầu quiz hoặc khi số lượng cards thay đổi
    setOrder(shuffle(Array.from({length: cards.length}, (_, i) => i)));
    setIndex(0);
    // eslint-disable-next-line
  }, [cards.length]);

  useEffect(() => {
    if (cards.length < 2 || order.length === 0) {
      setChoices([]);
      return;
    }
    const current = cards[order[index]];
    let wrongs = cards.filter((c, i) => i !== order[index]).map(c => c.back);
    wrongs = shuffle(wrongs).slice(0, 3);
    const allChoices = shuffle([current.back, ...wrongs]);
    setChoices(allChoices);
    setSelected(null);
    setResult(null);
  }, [index, order, cards]);

  function shuffle(arr) {
    return arr
      .map((v) => ({ v, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ v }) => v);
  }

  const isQuizReady = cards.length >= 2 && order.length > 0;
  const current = isQuizReady ? cards[order[index]] : null;

  const handleChoice = (choice) => {
    setSelected(choice);
    const isCorrect = choice === current.back;
    setResult(isCorrect ? "Đúng!" : "Sai!");
    if (isCorrect) setScore((prev) => prev + 1);
  };

  useEffect(() => {
    if (isQuizReady && selected && index < cards.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isQuizReady, selected, index, cards.length]);

  const nextCard = () => {
    if (index < cards.length - 1) {
      setIndex((prev) => prev + 1);
    }
  };

  const resetQuiz = () => {
    setOrder(shuffle(Array.from({length: cards.length}, (_, i) => i)));
    setIndex(0);
    setScore(0);
  };

  if (!isQuizReady) {
    return <p>⚠️ Cần ít nhất 2 thẻ để quiz.</p>;
  }
  return (
    <div className="quiz">
      <h2>📝 Quiz</h2>
      <div className="quiz-card">
        <p><strong>Câu hỏi:</strong> {current.front}</p>
        <div className="quiz-choices" style={{display: 'flex', flexDirection: 'row', gap: '18px', margin: '18px 0', justifyContent: 'center', alignItems: 'center'}}>
          {choices.map((choice, i) => (
            <button
              key={i}
              className={`quiz-choice-btn${selected === choice ? " selected" : ""}`}
              onClick={() => !selected && handleChoice(choice)}
              disabled={!!selected}
            >
              {choice}
            </button>
          ))}
        </div>
        {result && (
          <p className={`quiz-result ${result === "Đúng!" ? "correct" : "incorrect"}`}>{result}</p>
        )}
      </div>
      <div className="quiz-score">
        <span>Tổng điểm: {score}/{cards.length}</span>
      </div>
      <div className="quiz-buttons">
        <button onClick={nextCard} disabled={index >= cards.length - 1}>Câu tiếp</button>
        <button onClick={resetQuiz}>🔄 Chơi lại</button>
      </div>
    </div>
  );
}

export default Quiz;
