import React from 'react';
import { UserCircle, ShoppingBag, Award, Sparkles, Trash2 } from 'lucide-react';

export default function Sidebar({ user, onClearChat }) {
    return (
        <div className="glass-panel" style={{
            width: '300px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid rgba(255, 255, 255, 0.1)',
            borderTop: 'none',
            borderBottom: 'none',
            borderLeft: 'none',
            borderRadius: '0'
        }}>
            <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <Sparkles color="#60a5fa" />
                <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Virtual Try-On AI</h1>
            </div>

            <div style={{ padding: '1.5rem', flex: 1 }}>
                <h2 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em', marginBottom: '1rem' }}>
                    Jewelery Brand Profile
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <UserCircle size={20} color="#94a3b8" />
                        <span>{user.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Award size={20} color="#94a3b8" />
                        <span style={{ color: '#fbbf24' }}>{user.plan}</span>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', color: '#60a5fa' }}>About</h3>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#94a3b8' }}>
                        AI Assistant answering questions about the Virtual Try-On integration.
                    </p>
                </div>
            </div>


            <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <button
                    onClick={onClearChat}
                    className="glass-button"
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                >
                    <Trash2 size={18} />
                    Clear Chat
                </button>
            </div>
        </div>
    );
}
