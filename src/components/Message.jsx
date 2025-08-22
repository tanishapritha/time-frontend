function Message({ text, isBot, timestamp }) {
  return (
    <div className={`message ${isBot ? "bot" : "user"}`}>
      <p>{text}</p>
      <span className="timestamp">{timestamp}</span>
    </div>
  );
}

export default Message;
