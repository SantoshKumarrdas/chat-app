import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import menuIcon from '../assets/menu_icon.png';
import searchIcon from '../assets/search_icon.png';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';
import { ChatContext } from '../../context/ChatContext';
import { Delete } from "../components/Delete";
import { Paperclip } from '../components/Paperclip';
function Sidebar() {
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
  } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const [input, setInput] = useState('');
  const navigate = useNavigate();
  const filteredUsers = input
    ? users.filter((user) =>
      user.fullName.toLowerCase().includes(input.toLowerCase())
    )
    : users;

  useEffect(() => {
    getUsers();
  }, [onlineUsers]);

  return (
    <div className={`bg-[#8185b2]/10 h-full p-5 rounded-r-xl overflow-y-scroll text-white ${selectedUser ? 'max-md:hidden' : ''}`}>
      <div className='pb-5'>
        {/* Header */}
        <div className="flex justify-between items-center">
          <img src={logo} alt='logo' className='max-w-40' />
          <div className="relative py-2 group">
            <img src={menuIcon} alt='Menu' className='max-h-5 cursor-pointer' />
            <div className="absolute hidden group-hover:block bg-gray-500 text-black p-2 right-0 mt-2 w-25 rounded shadow-md z-10">
              <div
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 cursor-pointer text-sm text-white"
              >
                <span>Edit Profile</span>
                <Paperclip width={20} height={20} />
              </div>
              <hr className='my-2 border-t border-blue-500' />
              <div onClick={logout} className="flex justify-center items-center gap-2 cursor-pointer text-sm text-white">
                <span className="text-sm text-center">Logout</span>
                <Delete width={20} height={20} stroke="white" />
              </div>
            </div>
          </div>
        </div>

        {/* Search Box */}
        <div className="bg-[#282142] rounded-full flex items-center gap-2 py-3 px-4 mt-5">
          <img src={searchIcon} alt="Search" className='w-3' />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type='text'
            className='bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1'
            placeholder='Search User'
          />
        </div>

        {/* User List */}
        <div className="flex flex-col mt-5">
          {filteredUsers.map((user) => (
            <div
              onClick={() => {
                setSelectedUser(user); setUnseenMessages(prev => ({
                  ...prev, [user._id]: 0
                }))
              }}
              key={user._id}
              className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm ${selectedUser?._id === user._id ? 'bg-[#282142]/50' : ''
                }`}
            >
              <img
                src={user.profilePic || assets.avatar_icon}
                alt=""
                className="w-[35px] aspect-[1/1] rounded-full"
              />
              <div className="flex flex-col leading-5">
                <p>{user.fullName}</p>
                {onlineUsers.includes(user._id) ? (
                  <span className="text-green-400 text-xs">Online</span>
                ) : (
                  <span className="text-neutral-400 text-xs">Offline</span>
                )}
              </div>
              {unseenMessages[user._id] > 0 && (
                <p className='absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-500/50'>
                  {unseenMessages[user._id]}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
