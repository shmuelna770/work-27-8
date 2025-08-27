import { useState } from "react";

export default function Mood() {
  const [mood, setMood] = useState("😐 Neutral");
  const [history, setHistory] = useState([""]);
  const [count, setCount] = useState({
    happy: 0,
    sad: 0,
    angry: 0,
  });

  const moods = ["😀 Happy", "😢 Sad", "😡 Angry"];
  const keys = ["happy", "sad", "angry"];

  const handleRandom = () => {
    const i = Math.floor(Math.random() * moods.length);
    const chosenMood = moods[i];
    const chosenKey = keys[i];

    setHistory([...history, mood]);
    setMood(chosenMood);
    setCount({ ...count, [chosenKey]: count[chosenKey] + 1 });
  };
  return (
    <div>
      <h2>{mood} </h2>
      <button
        onClick={() => {
          setHistory([...history, mood]);
          setMood("😀 Happy");
          setCount({ ...count, happy: count.happy + 1 });
        }}
      >
        😀 Happy
      </button>

      <button
        onClick={() => {
          setHistory([...history, mood]);
          setMood("😢 Sad");
          setCount({ ...count, sad: count.sad + 1 });
        }}
      >
        😢 Sad
      </button>

      <button
        onClick={() => {
          setHistory([...history, mood]);
          setMood("😡 Angry");
          setCount({ ...count, angry: count.angry + 1 });
        }}
      >
        😡 Angry
      </button>

      <ul>
        {history.slice(-3).map((item, index) => (
          <li key={index}>{item} </li>
        ))}
      </ul>

      <button
        onClick={() => {
          setMood("😐 Neutral");
          setHistory([""]);
          setCount({
            happy: 0,
            sad: 0,
            angry: 0,
          });
        }}
      >
        rest
      </button>

      <button onClick={handleRandom}>Random</button>

      <p>😀 Happy pressed: {count.happy}</p>
      <p>😢 Sad pressed:{count.sad}</p>
      <p>😡 Angry pressed:{count.angry}</p>
    </div>
  );
}
