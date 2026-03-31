import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaUser, FaRobot } from "react-icons/fa";
import "./Chatbot.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 Welcome to Rolex Cakes & Bakery. Ask me about products, orders, delivery, or custom cakes!",
    },
  ]);
  const [input, setInput] = useState("");

  const chatBoxRef = useRef(null);   // ✅ add this
  const chatEndRef = useRef(null);

  // ✅ Auto-scroll ONLY the chat box (not the whole page)
  useEffect(() => {
    if (!chatBoxRef.current) return;
    chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userText = input;
    const newMessages = [...messages, { sender: "user", text: userText }];
    setMessages(newMessages);

    try {
      const user = JSON.parse(localStorage.getItem("User"));
      const userId = user?._id;

      if (!userId) {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "You are not logged in. Please log in to use this feature." },
        ]);
        setInput("");
        return;
      }

      const res = await axios.post("http://localhost:4000/api/chatbot/message", {
        message: userText,
        userId: userId,
      });

      const botReply = res.data.reply;
      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    }

    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbotPage">
      <div className="chatbotShell" data-reveal>
        {/* Header */}
        <div className="chatHeader">
          <div className="chatHeaderLeft">
            <div className="chatAvatar">
              <FaRobot />
            </div>
            <div className="chatHeaderText">
              <h2>Rolex Bakery Assistant</h2>
              <p>Fast help • Orders • Delivery • Custom cakes</p>
            </div>
          </div>

          <div className="chatHeaderRight">
            <span className="statusDot" />
            <span className="statusText">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div className="chatBox" ref={chatBoxRef}> {/* ✅ add ref here */}
          {messages.map((msg, index) => (
            <div key={index} className={`messageRow ${msg.sender}`}>
              <div className="msgIcon">{msg.sender === "user" ? <FaUser /> : <FaRobot />}</div>

              <div className={`bubble ${msg.sender}`}>
                <div className="bubbleText">{msg.text}</div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="inputArea">
          <input
            type="text"
            value={input}
            placeholder="Ask about cakes, delivery, order status..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSend} className="sendBtn">
            Send
          </button>
        </div>

        <div className="hint">
          Tip: Press <b>Enter</b> to send
        </div>
      </div>
    </div>
  );
};

export default Chatbot;