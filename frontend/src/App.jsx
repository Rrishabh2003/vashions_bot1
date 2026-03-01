import React, { useState } from 'react';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import Sidebar from './components/Sidebar';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const mockUser = {
  name: 'Shreyas',
  plan: 'Premium',
  last_order: '#3912'
};

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (query) => {
    const userMsg = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, user_data: mockUser })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      const aiMsg = {
        role: 'assistant',
        content: data.response,
        sources: data.sources
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Error communicating with backend:", error);
      const errorMsg = {
        role: 'assistant',
        content: 'System is not fully initialized or backend is unreachable. Please check backend settings.'
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div className="blob blob-1"></div>
      <div class="blob blob-2"></div>

      <div className="glass-panel" style={{
        display: 'flex',
        width: '100%',
        maxWidth: '1200px',
        height: 'calc(100vh - 4rem)',
        margin: '2rem auto',
        borderRadius: '1rem',
        overflow: 'hidden'
      }}>
        <Sidebar user={mockUser} onClearChat={handleClearChat} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <ChatWindow messages={messages} isLoading={isLoading} />
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}

export default App;
