import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import Sidebar from './Sidebar';
import ChatWindow from './ChatWindow';

const API_URL = 'http://localhost:5000/api';
const SOCKET_URL = 'http://localhost:5000';

const ChatLayout = ({ user, onLogout }) => {
  const [socket, setSocket] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);

  // Init Socket
  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.on('connect', () => {
      newSocket.emit('register', user._id);
    });

    return () => newSocket.close();
  }, [user]);

  // Fetch Users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${API_URL}/users`, {
          params: { currentUserId: user._id }
        });
        setUsers(res.data);
      } catch (err) {
        console.error('Failed to fetch users', err);
      }
    };
    fetchUsers();
    
    // Polling users every few seconds as a simple dynamic update fallback
    const interval = setInterval(fetchUsers, 10000);
    return () => clearInterval(interval);
  }, [user]);

  // Handle Incoming Messages
  useEffect(() => {
    if (!socket) return;
    
    const handleReceiveMessage = (newMessage) => {
      // Only append if the message belongs to the active chat
      if (
        activeChat &&
        (newMessage.sender === activeChat._id || newMessage.receiver === activeChat._id)
      ) {
        setMessages((prev) => [...prev, newMessage]);
      } else {
        // Here we could implement unread badges or notifications
        console.log('New message from', newMessage.sender);
      }
    };

    socket.on('receiveMessage', handleReceiveMessage);

    return () => {
      socket.off('receiveMessage', handleReceiveMessage);
    };
  }, [socket, activeChat]);

  // Fetch Chat History when active chat changes
  useEffect(() => {
    if (!activeChat) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(`${API_URL}/messages/${user._id}/${activeChat._id}`);
        setMessages(res.data);
      } catch (err) {
        console.error('Failed to fetch messages', err);
      }
    };

    fetchMessages();
  }, [activeChat, user]);

  const sendMessage = (text) => {
    if (!text.trim() || !activeChat || !socket) return;
    socket.emit('sendMessage', {
      sender: user._id,
      receiver: activeChat._id,
      text: text.trim()
    });
  };

  return (
    <div className="flex w-full max-w-7xl h-[95vh] bg-white rounded-lg shadow-xl overflow-hidden">
      <Sidebar 
        users={users} 
        activeChat={activeChat} 
        setActiveChat={setActiveChat} 
        user={user}
        onLogout={onLogout}
      />
      {activeChat ? (
        <ChatWindow 
          activeChat={activeChat} 
          messages={messages} 
          currentUser={user} 
          onSendMessage={sendMessage}
        />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 border-l border-gray-200">
          <div className="w-64 h-64 mb-6">
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-gray-300">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.05 19.43 4 16.05 4 12C4 7.95 7.05 4.57 11 4.07V19.93ZM13 4.07C16.95 4.57 20 7.95 20 12C20 16.05 16.95 19.43 13 19.93V4.07Z" fill="currentColor"/>
            </svg>
          </div>
          <h2 className="text-3xl font-light text-gray-600 mb-2">WhatsApp Web Clone</h2>
          <p className="text-gray-500">Select a chat to start messaging.</p>
        </div>
      )}
    </div>
  );
};

export default ChatLayout;
