

import { useEffect, useState } from "react";
import axios from "axios";
import ChatMessage from "../components/chatMesaage.jsx";
import ChatInput from "../components/chatInput.jsx";

function ChatWindow({ conversationId, currentUser }) {
  const [messages, setMessages] = useState([]);

  // fetch messages when conversationId changes
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/messages/getmessages/${conversationId}`);

        setMessages(res.data.message); 
      } catch (err) {
        console.error("Error fetching messages", err);
      }
    };

    fetchMessages();
  }, [conversationId]);

  const handleSend = async (text) => {
    try {
      const res = await axios.post(`localhost://localhost/api/messages/sendmessage/${receiverId }`, {
        message: text,
      });
      setMessages((prev) => [...prev, res.data.conversation.messages.slice(-1)[0]]);
    } catch (err) {
      console.error("Error sending message", err);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg) => (
          <ChatMessage key={msg._id} msg={msg} currentUserId={currentUser._id} />
        ))}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default ChatWindow;
