import React, { useRef, useEffect } from 'react';
import { Bot, User } from 'lucide-react';

export default function ChatWindow({ messages, isLoading }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    if (messages.length === 0) {
        return (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                <p>Ask me about the Virtual Try-On integration, pricing, and features.</p>
            </div>
        );
    }


    return (
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                    <div key={idx} style={{ display: 'flex', gap: '1rem', flexDirection: isUser ? 'row-reverse' : 'row' }}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            backgroundColor: isUser ? '#2563eb' : 'rgba(255, 255, 255, 0.1)'
                        }}>
                            {isUser ? <User size={20} color="white" /> : <Bot size={20} color="#60a5fa" />}
                        </div>

                        <div style={{ maxWidth: '75%' }}>
                            <div className={`glass-chat-bubble ${isUser ? 'user' : ''}`} style={{ padding: '1rem', borderRadius: '1rem', borderTopRightRadius: isUser ? '0' : '1rem', borderTopLeftRadius: !isUser ? '0' : '1rem' }}>
                                <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{msg.content}</p>
                            </div>

                            {!isUser && msg.sources && msg.sources.length > 0 && (
                                <details style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
                                    <summary style={{ cursor: 'pointer', outline: 'none' }}>View Sources</summary>
                                    <div style={{ marginTop: '0.5rem', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '0.5rem' }}>
                                        {msg.sources.map((src, i) => (
                                            <p key={i} style={{ margin: '0 0 0.5rem 0' }}>Source {i + 1}: {src.substring(0, 150)}...</p>
                                        ))}
                                    </div>
                                </details>
                            )}
                        </div>
                    </div>
                );
            })}

            {isLoading && (
                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'row' }}>
                    <div style={{
                        width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)'
                    }}>
                        <Bot size={20} color="#60a5fa" />
                    </div>
                    <div className="glass-chat-bubble" style={{ padding: '1rem', borderRadius: '1rem', borderTopLeftRadius: '0' }}>
                        <p style={{ margin: 0, color: '#94a3b8' }}>Thinking...</p>
                    </div>
                </div>
            )}

            <div ref={bottomRef} />
        </div>
    );
}
