import { useState, useEffect, useRef } from 'react';
import Message from './Message';

function ChatPage({ friend, toggleSidebar }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const lastRequestTime = useRef(0);

  const getCacheKey = (message, friendName, friendYear) =>
    `chat_${friendName}_${friendYear}_${message.replace(/\s+/g, '_')}`;

  useEffect(() => {
    if (friend) {
      setMessages([]);
      setIsLoading(true);
      const timer = setTimeout(() => {
        setMessages([
          {
            id: Date.now(),
            text: `Greetings from ${friend.year}, ${friend.name} here! What's on your mind?`,
            isBot: true,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
        setIsLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [friend]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const now = Date.now();
    if (now - lastRequestTime.current < 2000) return; // 2-second cooldown
    lastRequestTime.current = now;

    const newMessage = {
      id: Date.now(),
      text: input,
      isBot: false,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages([...messages, newMessage]);
    setInput('');
    setIsLoading(true);

    const cacheKey = getCacheKey(input, friend.name, friend.year);
    const cachedResponse = localStorage.getItem(cacheKey);
    if (cachedResponse) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: cachedResponse,
          isBot: true,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
      setIsLoading(false);
      return;
    }

    // Simulate DeepSeek API response
    try {
      const simulatedResponse = friend.year < 0
        ? `I'm ${friend.name}, in ${friend.year} BC. Life is raw—torches flicker, and we carve tales in stone. What do you seek from my ancient world?`
        : `I'm ${friend.name}, in ${friend.year}. The era hums with ${friend.year < 1900 ? 'steam and ink' : 'circuits and light'}. What sparks your curiosity?`;
      // Simulate delay to mimic API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      localStorage.setItem(cacheKey, simulatedResponse);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: simulatedResponse,
          isBot: true,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } catch (error) {
      console.error('Simulated Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: `Error retrieving message from ${friend.year}. Please try again.`,
          isBot: true,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <button
        className="sidebar-toggle"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      {friend ? (
        <>
          <h2 className="chat-header">
            Chatting with {friend.name} from {friend.year}
          </h2>
          <div className="messages-container">
            {messages.map((msg) => (
              <Message
                key={msg.id}
                text={msg.text}
                isBot={msg.isBot}
                timestamp={msg.timestamp}
              />
            ))}
            {isLoading && (
              <div className="loading-indicator">
                <div className="rocket">🚀</div>
                <div className="rocket rocket-delayed">🚀</div>
                <span className="loading-text">Retrieving message from {friend.year}...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send a message through time..."
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              aria-label="Message input"
              disabled={isLoading}
            />
            <button onClick={handleSend} aria-label="Send message" disabled={isLoading}>
              Send
            </button>
          </div>
        </>
      ) : (
        <div className="no-friend-selected">
          Select a time traveler to start chatting!
        </div>
      )}
    </div>
  );
}

export default ChatPage;