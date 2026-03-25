import React from 'react';

const Sidebar = ({ users, activeChat, setActiveChat, user, onLogout }) => {
  return (
    <div className="w-1/3 min-w-[300px] border-r border-gray-200 flex flex-col bg-white">
      {/* Header */}
      <div className="h-16 bg-gray-100 flex items-center justify-between px-4 sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold uppercase">
            {user.username.charAt(0)}
          </div>
          <span className="font-semibold text-gray-800">{user.username}</span>
        </div>
        <button 
          onClick={onLogout}
          className="text-gray-500 hover:text-red-500"
          title="Logout"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>

      {/* Search mock */}
      <div className="p-2 bg-white">
        <div className="bg-gray-100 flex items-center px-3 py-2 rounded-lg">
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search or start new chat" 
            className="bg-transparent border-none focus:outline-none ml-3 w-full text-sm"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto">
        {users.length === 0 ? (
          <p className="text-center text-gray-500 mt-6 text-sm">No other users found.</p>
        ) : (
          users.map((u) => (
            <div 
              key={u._id}
              onClick={() => setActiveChat(u)}
              className={`flex items-center p-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 transition duration-150 ${activeChat?._id === u._id ? 'bg-gray-100' : ''}`}
            >
              <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold text-lg uppercase flex-shrink-0">
                {u.username.charAt(0)}
              </div>
              <div className="ml-4 flex-1">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-medium text-gray-900">{u.username}</h3>
                </div>
                {/* Mock last message placeholder */}
                <p className="text-sm text-gray-500 truncate text-ellipsis w-48">Click to start chatting</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
