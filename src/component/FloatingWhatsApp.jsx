// src/components/FloatingWhatsApp.js
import React, { useState } from 'react';

function FloatingWhatsApp({ phoneNumber, accountName, avatar, statusMessage, chatMessage, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const openChat = () => setIsOpen(!isOpen);

  const sendMessage = () => {
    const url = `https://wa.me/${phoneNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setMessage('');
  };

  return (
    <div className="floating-whatsapp">
      {isOpen && (
        <div className="chat-box">
          <div className="chat-header">
            <img src={avatar} alt="Avatar" className="avatar" />
            <div>
              <div className="account-name">{accountName}</div>
              <div className="status-message">{statusMessage}</div>
            </div>
          </div>
          <div className="chat-body">
            <p>{chatMessage}</p>
            <textarea
              placeholder={placeholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={2}
            />
            <button className="send-button" onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
      <button className="floating-button" onClick={openChat}>
        <img src="/whatsapp.png" alt="WhatsApp" />
      </button>
    </div>
  );
}

export default FloatingWhatsApp;
