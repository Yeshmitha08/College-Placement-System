import React, { useEffect, useState } from "react";
// import "./assests/chatbox.css"

export default function ChatBox() {
    // full conversation
    const conversation = [
        { sender: "Ravi", text: "Hey, did you check the TCS placement drive details?" },
        { sender: "You", text: "Yeah, I saw it. The test is on Monday, right?" },
        { sender: "Ravi", text: "Yes, at 10 AM in Lab 3. Make sure you bring your ID card." },
        { sender: "You", text: "Got it ✅ Did you start practicing aptitude questions?" },
        { sender: "Ravi", text: "Yes, I'm using IndiaBix and some coding problems from LeetCode." },
        { sender: "You", text: "Great! Let’s practice together this weekend." },
        { sender: "Ravi", text: "Sure! That will help us both. See you then! 🚀" }
    ];

    const [messages, setMessages] = useState([]);
    const [index, setIndex] = useState(0);

    // show messages one by one
    useEffect(() => {
        if (index < conversation.length) {
            const timer = setTimeout(() => {
                setMessages((prev) => [...prev, conversation[index]]);
                setIndex((prev) => prev + 1);
            }, 1500); // delay between messages
            return () => clearTimeout(timer);
        }
    }, [index]);

    return (
        <div className="chat-wrapper">
            <h3 className="chat-title">Placement Chat 💬</h3>
            <div className="chat-container">
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`chat-bubble ${msg.sender === "You" ? "sent" : "received"}`}
                    >
                        <span className="sender">{msg.sender}</span>
                        <p>{msg.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
