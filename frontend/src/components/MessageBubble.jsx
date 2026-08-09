function MessageBubble({ message }) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`flex mb-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl ${
          isUser
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-slate-100 text-slate-800 rounded-bl-none"
        }`}
      >
        <div className="text-xs font-semibold mb-1 opacity-70">
          {isUser ? "You" : "🤖 CRM Assistant"}
        </div>

        <p className="text-sm whitespace-pre-wrap leading-6">
          {message.text}
        </p>
      </div>
    </div>
  );
}

export default MessageBubble;