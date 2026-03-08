import React, { useState } from "react";

function Dashboard({ user, setUser }) {
  const [questions, setQuestions] = useState([]);
  const [references, setReferences] = useState("");
  const [answers, setAnswers] = useState([]);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleQuestionUpload = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const q = text.split("\n").filter((x) => x.trim() !== "");
      setQuestions(q);
    };
    reader.readAsText(file);
  };

  const handleReferenceUpload = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onload = (event) => {
      setReferences(event.target.result);
    };
    reader.readAsText(file);
  };

  const generateAnswers = () => {
    const ref = references.toLowerCase();

    const results = questions.map((q) => {
      let answer = "Not found in references";
      let citation = "None";

      const words = q.toLowerCase().split(" ");

      words.forEach((w) => {
        if (ref.includes(w)) {
          answer = "Answer based on reference mentioning: " + w;
          citation = "reference file";
        }
      });

      return { question: q, answer, citation };
    });

    setAnswers(results);
  };

  const updateAnswer = (index, value) => {
    const updated = [...answers];
    updated[index].answer = value;
    setAnswers(updated);
  };

  const exportFile = () => {
    let text = "";

    answers.forEach((a) => {
      text += "Question: " + a.question + "\n";
      text += "Answer: " + a.answer + "\n";
      text += "Citation: " + a.citation + "\n\n";
    });

    const blob = new Blob([text], { type: "text/plain" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "completed_questionnaire.txt";
    a.click();
  };

  return (
    <div className="container">
      <h2>Welcome {user}</h2>

      <button onClick={logout}>Logout</button>

      <h3>Upload Questionnaire</h3>
      <input type="file" onChange={handleQuestionUpload} />

      <h3>Upload Reference Document</h3>
      <input type="file" onChange={handleReferenceUpload} />

      <br />
      <button onClick={generateAnswers}>Generate Answers</button>

      <h3>Results</h3>

      {answers.map((a, i) => (
        <div key={i} className="card">
          <b>Question:</b> {a.question}

          <textarea
            value={a.answer}
            onChange={(e) => updateAnswer(i, e.target.value)}
          />

          <p>Citation: {a.citation}</p>
        </div>
      ))}

      {answers.length > 0 && (
        <button onClick={exportFile}>Export Document</button>
      )}
    </div>
  );
}

export default Dashboard;