import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AIChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useLocalStorage('ai_session', null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await api.post('/ai/chat', {
        message: input,
        session_id: sessionId,
        user_phone: localStorage.getItem('userPhone') || null
      });
      const { reply, session_id } = response.data;
      if (!sessionId) setSessionId(session_id);
      setMessages(prev => [...prev, { text: reply, isUser: false }]);
    } catch (error) {
      console.error('AI error:', error);
      setMessages(prev => [...prev, { text: "Sorry, something went wrong.", isUser: false }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} mb-4`}>
            <div className={`max-w-[70%] rounded-lg px-4 py-2 ${msg.isUser ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 shadow'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && <div className="text-gray-500 italic">AI is typing...</div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="border-t bg-white p-4">
        <div className="flex gap-2 max-w-3xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;