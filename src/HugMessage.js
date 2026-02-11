import React, { useState } from "react";

function HugMessage({ message }) {
  const [isHugging, setIsHugging] = useState(false);

  const handleStart = () => setIsHugging(true);
  const handleEnd = () => setIsHugging(false);

  const randomDelay = Math.random() * 3;

  return (
    <div
      className={`hug-card ${isHugging ? "hugging" : ""}`}
      style={{ animationDelay: `${randomDelay}s` }}
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
    >
      <div className="heart-icon">❤️</div>
      {message.name && message.name !== "Anonymous" && (
        <p className="sender">— {message.name}</p>
      )}
      <p className="message-text">{message.message}</p>
      {isHugging && <div className="hug-overlay">🤗</div>}
    </div>
  );
}

export default HugMessage;
