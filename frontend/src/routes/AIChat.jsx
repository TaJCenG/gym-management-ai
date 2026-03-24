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
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ textAlign: msg.isUser ? 'right' : 'left', margin: '0.5rem 0' }}>
            <div style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              borderRadius: '12px',
              backgroundColor: msg.isUser ? '#007bff' : '#e9ecef',
              color: msg.isUser ? 'white' : 'black',
              maxWidth: '70%'
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && <div style={{ textAlign: 'left' }}><em>AI is typing...</em></div>}
        <div ref={messagesEndRef} />
      </div>
      <div style={{ padding: '1rem', borderTop: '1px solid #ddd', display: 'flex' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type your message..."
          style={{ flex: 1, padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button onClick={sendMessage} style={{ marginLeft: '0.5rem', padding: '0.5rem 1rem' }}>
          Send
        </button>
      </div>
    </div>
  );
};

export default AIChat;