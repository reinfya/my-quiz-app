import React, { useState, useEffect } from "react";

const questionsData = [
  { word: "apple", options: ["りんご", "みかん", "ぶどう", "バナナ"], answer: "りんご" },
  { word: "cat", options: ["犬", "猫", "鳥", "魚"], answer: "猫" },
  { word: "dog", options: ["犬", "猫", "鳥", "魚"], answer: "犬" },
  { word: "banana", options: ["バナナ", "りんご", "もも", "ぶどう"], answer: "バナナ" }
];

function shuffleArray(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setQuestions(shuffleArray(questionsData));
  }, []);

  console.log("current:", current, "questions.length:", questions.length);

  if (questions.length === 0) return <div>Loading...</div>;

  // 終了ページ
  if (current >= questions.length) {
    return (
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h2>終了！</h2>
        <p>正解数: {score}</p>
        <p>不正解数: {wrong}</p>
        <p>合計問題数: {questions.length}</p>
        <button
          onClick={() => {
            setScore(0);
            setWrong(0);
            setCurrent(0);
            setShowAnswer(false);
            setMessage("");
            setQuestions(shuffleArray(questionsData));
          }}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            marginTop: "20px",
            cursor: "pointer",
            borderRadius: "5px",
            border: "1px solid #ccc",
            backgroundColor: "#f0f0f0"
          }}
        >
          もう一度挑戦
        </button>
      </div>
    );
  }

  const currentOptions = shuffleArray(questions[current].options);

  const handleClick = (option) => {
    if (!showAnswer) {
      if (option === questions[current].answer) {
        setScore(score + 1);
        setMessage("✅ 正解！");
      } else {
        setWrong(wrong + 1);
        setMessage(`❌ 不正解… 正解は ${questions[current].answer}`);
      }
      setShowAnswer(true);
    }
  };

  const nextQuestion = () => {
    // 最後の問題なら showAnswer をリセットせず終了ページへ
    if (current < questions.length - 1) {
      setShowAnswer(false);
      setMessage("");
      setCurrent(current + 1);
    } else {
      setCurrent(current + 1); // これで終了ページ判定に入る
    }
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",      // 縦に並べる
        justifyContent: "center",     // 縦方向中央
        alignItems: "center",         // 横方向中央
        height: "100vh",              // 画面全体の高さ
        fontFamily: "sans-serif",
        padding: "20px",
        textAlign: "center"           // テキストを中央揃え
      }}
    >
      <h1>{questions[current].word}</h1>
      <ul style={{ listStyle: "none", padding: 0, width: "200px" }}>
        {currentOptions.map((option) => (
          <li
            key={option}
            onClick={() => handleClick(option)}
            style={{
              backgroundColor: showAnswer
                ? option === questions[current].answer
                  ? "lightgreen"
                  : "lightcoral"
                : "white",
              cursor: "pointer",
              margin: "5px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          >
            {option}
          </li>
        ))}
      </ul>
      {showAnswer && (
        <button onClick={nextQuestion}>
          {current < questions.length - 1 ? "次の問題へ" : "結果を見る"}
        </button>
      )}

      {showAnswer && <p style={{ fontSize: "18px", fontWeight: "bold" }}>{message}</p>}
    </div>
  );
}
