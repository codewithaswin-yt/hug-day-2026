import React, { useState } from "react";
import HugMessage from "./HugMessage";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Moolwan",
      message: "Sending warm hugs across the miles! +1 ❤️",
    },
    {
      id: 2,
      name: "Anonymous",
      message: "Hugs to everyone feeling lonely today. You're not alone! 🤗",
    },
    {
      id: 3,
      name: "Sarah",
      message:
        "Miss my sister so much. Wrapping you in the biggest virtual hug!",
    },
    {
      id: 4,
      name: "",
      message:
        "To my grandma: thinking of your warm smiles and sending all my love today.",
    },
    {
      id: 5,
      name: "Alex",
      message:
        "Hug day reminder: reach out to someone you miss. They need it too ❤️",
    },
    {
      id: 6,
      name: "Anonymous",
      message:
        "From India to the world — collective warm hugs for everyone missing someone special.",
    },
    {
      id: 7,
      name: "Luna",
      message: "To my best friend far away: squeezing you tight right now!",
    },
    {
      id: 8,
      name: "Anonymous",
      message: "Hope this hug finds you and makes your day a little brighter.",
    },
  ]);

  const [newName, setNewName] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const addMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages([
      ...messages,
      {
        id: Date.now(),
        name: newName.trim() || "Anonymous",
        message: newMessage.trim(),
      },
    ]);

    setNewName("");
    setNewMessage("");
  };

  return (
    <div className="app">
      <header>
        <h1>
          Hug Day <span>🌹</span>
        </h1>
        <p>A community board of warm messages for those we miss</p>
      </header>

      <form className="hug-form" onSubmit={addMessage}>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Your name (optional)"
          maxLength={30}
        />
        <textarea
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Write your warm hug message here..."
          rows="4"
          maxLength={200}
        />
        <button type="submit" className="send-btn">
          Send Virtual Hug ❤️
        </button>
      </form>

      <div className="gallery">
        {messages.map((msg) => (
          <HugMessage key={msg.id} message={msg} />
        ))}
      </div>

      <footer>Made with ❤️ • CodeWithAswin</footer>
    </div>
  );
}

export default App;
