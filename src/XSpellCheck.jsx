import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

const XSpellCheck = () => {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const input = e.target.value;
    setText(input);

    if (!input.trim()) {
      setSuggestion("");
      return;
    }

    const words = input.split(/\s+/);
    const firstMisspelled = words.find((word) =>
      customDictionary.hasOwnProperty(word.toLowerCase())
    );

    if (firstMisspelled) {
      const corrected = customDictionary[firstMisspelled.toLowerCase()];
      setSuggestion(`Did you mean: ${corrected}?`);
    } else {
      setSuggestion("");
    }
  };

  return (
    <div style={styles.container}>
      <h1>XSpellCheck</h1>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type your text here..."
        style={styles.textarea}
      ></textarea>
      {suggestion && <p>{suggestion}</p>}
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "10px",
    fontSize: "16px",
  },
};

export default XSpellCheck;
