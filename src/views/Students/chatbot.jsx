import { useState } from "react";

export default function Chatbot({ role }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Ask me anything." }
  ]);
  const [input, setInput] = useState("");

  const toggleChat = () => setIsOpen(!isOpen);

  // Predefined Q&A
  const responses = {
    student: {
      "how to apply for a job": "Go to Jobs page → Select a job → Click Apply.",
      "check my applications": "Navigate to Applications page to track status.",
      "profile update": "You can update your profile in the Profile section.",
      "hi": "Hello Student! 👋 How can I help you today?"
    },
    admin: {
      "how to view users": "Go to Users page → See list of all registered students.",
      "check analytics": "Navigate to Analytics page for placement insights.",
      "add a job": "In the Jobs section, you can add new job postings.",
      "hi": "Hello Admin! 👋 What would you like to manage today?"
    }
  };

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userText = input.toLowerCase().trim();

    // Add user message
    const newMessages = [...messages, { sender: "user", text: input }];

    // Find response from dictionary
    let reply = responses[role][userText];

    if (!reply) {
      reply = "Sorry, I don’t understand that. Please try again.";
    }

    newMessages.push({ sender: "bot", text: reply });

    setMessages(newMessages);
    setInput("");
  };

  return (
    <div>
      {/* Floating button */}
      <button className="chatbot-btn" onClick={toggleChat}>💬</button>

      {/* Chat window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <span>
              {role === "student" ? "Student Assistant" : "Admin Assistant"}
            </span>
            <button onClick={toggleChat} className="close-btn">✖</button>
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message ${msg.sender === "user" ? "user" : "bot"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-footer">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
