import React, { useState, useEffect, useRef } from 'react';

const ChatWindow = ({ activeChat, messages, currentUser, onSendMessage }) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#e5ddd5]">
      {/* Header */}
      <div className="h-16 bg-gray-100 flex items-center px-4 sticky top-0 z-10 border-l border-gray-200">
        <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold uppercase">
          {activeChat.username.charAt(0)}
        </div>
        <div className="ml-4">
          <h2 className="font-semibold text-gray-800">{activeChat.username}</h2>
          <p className="text-xs text-gray-500">Tap here for contact info</p>
        </div>
      </div>

      {/* Messages Area */}
      {/* We use WhatsApp default web background pattern (mocked with a color here) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[#efeae2]">
        {messages.map((msg, index) => {
          const isMine = msg.sender === currentUser._id;
          return (
            <div key={index} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[70%] rounded-lg p-2 relative shadow-sm ${isMine ? 'bg-[#d9fdd3] text-gray-900 rounded-tr-none' : 'bg-white text-gray-900 rounded-tl-none'}`}
              >
                <p className="text-sm font-normal pb-3 pl-1 pr-6">{msg.text}</p>
                <span className="text-[10px] text-gray-500 absolute bottom-1 right-2">
                  {formatTime(msg.createdAt)}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="h-16 bg-gray-100 px-4 flex items-center space-x-4">
        {/* Emoji Button mock */}
        <button className="text-gray-500 hover:text-gray-600 transition">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        
        <form onSubmit={handleSend} className="flex-1 flex items-center">
          <input 
            type="text" 
            placeholder="Type a message" 
            className="flex-1 bg-white rounded-lg py-3 px-4 focus:outline-none text-gray-700"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button 
            type="submit" 
            className="ml-4 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition disabled:opacity-50"
            disabled={!inputText.trim()}
          >
            <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
