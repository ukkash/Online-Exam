import React, { useEffect, useState } from "react";

export default function Notifications() {
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        function handleEvent(e) {
            const { message, type = 'info', ttl = 4000 } = e.detail || {};
            const id = Date.now() + Math.random();
            setNotes(n => [...n, { id, message, type }]);
            setTimeout(() => {
                setNotes(n => n.filter(x => x.id !== id));
            }, ttl);
        }

        window.addEventListener('show-notification', handleEvent);

        // expose simple helper
        window.notify = (message, type = 'info', ttl = 4000) => {
            try {
                window.dispatchEvent(new CustomEvent('show-notification', { detail: { message, type, ttl } }));
            } catch (e) {}
        };

        return () => {
            window.removeEventListener('show-notification', handleEvent);
            try { delete window.notify; } catch (e) {}
        };
    }, []);

    if (!notes.length) return null;

    return (
        <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}>
            {notes.map(n => (
                <div key={n.id} style={{
                    marginBottom: 8,
                    padding: '10px 14px',
                    minWidth: 220,
                    borderRadius: 6,
                    color: '#fff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                    background: n.type === 'error' ? '#ef4444' : n.type === 'success' ? '#16a34a' : '#0369a1'
                }}>
                    {n.message}
                </div>
            ))}
        </div>
    );
}
