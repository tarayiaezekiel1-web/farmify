function ChatMessage({ message, currentUserId }) {
  const isOwnMessage = message.senderId._id === currentUserId;

  return (
    <div
      className={`chat-message ${isOwnMessage ? "own" : "other"}`}
      style={{
        display: "flex",
        justifyContent: isOwnMessage ? "flex-end" : "flex-start",
        marginBottom: "8px",
      }}
    >
      {!isOwnMessage && (
        <img
          src={message.senderId.image}
          alt={message.senderId.username}
          style={{ width: "30px", height: "30px", borderRadius: "50%", marginRight: "8px" }}
        />
      )}

      <div
        style={{
          background: isOwnMessage ? "#4f93ff" : "#e5e5e5",
          color: isOwnMessage ? "white" : "black",
          padding: "8px 12px",  
          borderRadius: "12px",
          maxWidth: "60%",
        }}
      >
        <p style={{ margin: 0 }}>{message.message}</p>
        <small style={{ fontSize: "10px", color: "#555" }}>
          {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </small>
      </div>
    </div>
  );
}

export default ChatMessage;
