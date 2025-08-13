import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
const socket = io("http://localhost:5000");

type ChatMessage = {
    username: string;
    message: string;
    timestamp: string;
};

//This is the chat feature on the dashboard
export function Chat() {
    const [username, setUsername] = useState("");
    const [isUsernameSet, setIsUsernameSet] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        socket.on("chatHistory", (history: ChatMessage[]) => {
            setMessages(history);
        });

        socket.on("receiveMessage", (data: ChatMessage) => {
            setMessages((prev) => [...prev, data]);
        });

        socket.emit("getChatHistory");

        return () => {
            socket.off("chatHistory");
            socket.off("receiveMessage");
        };
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (!message.trim()) return;
        socket.emit("sendMessage", { username, message });
        setMessage("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (!isUsernameSet) {
                if (!username.trim()) {
                    alert("Please enter a username.");
                    return;
                }
                setIsUsernameSet(true);
            } else {
                sendMessage();
            }
        }
    };



    return (
        <div className="flex flex-col h-full w-full p-2">
            {!isUsernameSet ? (
                <div className="flex gap-2 items-center">
                    <input
                        type="text"
                        placeholder="Enter username to start chatting with others"
                        className="border border-border bg-input text-foreground rounded px-2 py-1 mb-2 text-sm flex-1"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        className="border border-border rounded bg-primary text-primary-foreground px-3 py-1 text-sm hover:opacity-90"
                        onClick={() => {
                            if (!username.trim()) {
                                alert("Please enter a username.");
                                return;
                            }
                            setIsUsernameSet(true);
                        }}
                    >
                        Enter
                    </button>
                </div>
            ) : (
                <>
                    {/* Chat messages list */}
                    <div className="flex flex-col rounded shadow-inner flex-grow overflow-y-auto p-3 space-y-2 bg-muted text-muted-foreground">
                        {messages.map((msg, idx) => (
                            <div key={idx} className="bg-card text-card-foreground rounded p-2 shadow">
                                <span className="text-sm font-semibold text-primary">{msg.username} </span>
                                <span className="text-xs text-muted-foreground">
                                    {new Date(msg.timestamp).toLocaleTimeString()}
                                </span>
                                <div className="text-sm">{msg.message}</div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Message input box */}
                    <div className="flex mt-2 gap-2">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="flex-1 border border-border bg-input text-foreground rounded px-2 py-1 text-sm"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <button
                            onClick={sendMessage}
                            className="bg-primary text-primary-foreground px-4 py-1 rounded text-sm hover:opacity-90"
                        >
                            Send
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}


/*
//Original
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
const socket = io("http://localhost:5000");

export function Chat() {
    const [message, setMessage] = useState("");
    const [messageReceived, setMessageReceived] = useState<string[]>([]);

    const sendMessage = () => {
        socket.emit("sendMessage", message);
        setMessage("");
    };

    useEffect(() => {
        socket.on("receiveMessage", (data: string) => {
            setMessageReceived((prev) => [...prev, data]);
        });

    }, []);



    return (
        <div>
            <div>{messageReceived.map((m, i) => <div key={i}>{m}</div>)}</div>
            <input value={message} onChange={(e) => setMessage(e.target.value)} />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
}
*/