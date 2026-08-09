import { useState } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";

function ChatBox() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hello! 👋 I'm your CRM AI Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const sendMessage = async (messageText = input) => {
    const message = messageText.trim();

    if (!message || loading) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/ai/chat",
        {
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text: response.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI Error:", error);

      const errorMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text:
          error.response?.data?.message ||
          "Sorry, something went wrong. Please try again.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const suggestions = [
    "Suggest a follow-up for a Proposal lead",
    "Generate a professional follow-up email",
    "Create a WhatsApp message for a lead",
    "How can I improve my sales pipeline?",
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-slate-50">

      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
            🤖
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              CRM AI Assistant
            </h2>

            <p className="text-sm text-slate-500">
              Powered by Gemini
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
        <div className="max-w-4xl mx-auto">

          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
            />
          ))}

          {loading && (
            <div className="flex justify-start mb-4">
              <div className="bg-slate-100 px-5 py-3 rounded-2xl rounded-bl-none">
                <div className="flex gap-1">
                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce [animation-delay:150ms]">
                    ●
                  </span>
                  <span className="animate-bounce [animation-delay:300ms]">
                    ●
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 md:px-8 pb-3">
          <div className="max-w-4xl mx-auto">

            <p className="text-xs text-slate-500 mb-2">
              Try asking:
            </p>

            <div className="flex gap-2 flex-wrap">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition"
                >
                  {suggestion}
                </button>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t p-4">
        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto flex gap-3"
        >

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your CRM Assistant..."
            disabled={loading}
            className="flex-1 border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "..." : "Send"}
          </button>

        </form>
      </div>

    </div>
  );
}

export default ChatBox;