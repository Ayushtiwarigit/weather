import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { fetchWeatherByCity } from "../../redux/Slice/weatherSlice";
import "./WeatherChatBot.css";

const WeatherChatBot = () => {
  const dispatch = useDispatch();
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hi! Ask me about the weather in any city ☁️" },
  ]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const chatbotRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { type: "user", text: userMsg }]);
    setInput("");
    setIsLoading(true);

    const cityMatch = userMsg.match(/\b(in|at|of)?\s?([A-Za-z\s]+)\b/i);
    const city = cityMatch ? cityMatch[2].trim() : null;

    if (city) {
      dispatch(fetchWeatherByCity(city))
        .then((action) => {
          if (action.payload?.city) {
            const { city: name, temperature, condition } = action.payload;
            const response = `🌡️ It’s ${temperature}°C with ${condition.toLowerCase()} in ${name}.`;
            setMessages((prev) => [...prev, { type: "bot", text: response }]);
          } else {
            setMessages((prev) => [
              ...prev,
              { type: "bot", text: "❌ Sorry, I couldn’t find that city." },
            ]);
          }
        })
        .catch(() => {
          setMessages((prev) => [
            ...prev,
            {
              type: "bot",
              text: "❌ Sorry, something went wrong. Please try again.",
            },
          ]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "❓ Please include a city name." },
      ]);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`chatbot-icon ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        💬
      </div>
      {isOpen && (
        <div className="chatbot-box" ref={chatbotRef}>
          <div className="chat-header">
            <span>Weather Chatbot</span>
            <button className="cancel-button" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.type}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="message bot">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
          </div>
          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Ask weather in any city..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={isLoading}
            />
            <button onClick={handleSend} disabled={isLoading}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default WeatherChatBot;
