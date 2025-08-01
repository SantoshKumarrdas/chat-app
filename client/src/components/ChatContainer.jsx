import React, { useEffect, useRef, useState } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessageTime } from '../lif/utils';
import { useContext } from 'react';
import { ChatContext } from '../../context/ChatContext';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';

// ChatContainer.jsx

import { Paperclip } from '../components/Paperclip'; // adjust path if needed
import EmojiPicker from 'emoji-picker-react'; // ← ADD THIS
import { Album } from '../components/Image';
function ChatContainer() {
  const { messages, selectedUser, setSelectedUser, sendMessage, getMessages } = useContext(ChatContext);
  const { authUser, onlineUsers } = useContext(AuthContext);

  const [showEmojiPicker, setShowEmojiPicker] = useState(false); // ← Toggle


  const scrollEnd = useRef();
  const [input, setInput] = useState('');
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return null;
    await sendMessage({ text: input.trim() });
    setInput("");

  }

  const handleSendImage = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Select an image file");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      await sendMessage({ image: reader.result });
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  };

  const handleEmojiClick = (emojiData) => {
    setInput((prev) => prev + emojiData.emoji);
  };

  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser._id)
    }
  }, [selectedUser])

  useEffect(() => {
    if (scrollEnd.current && messages) {
      scrollEnd.current.scrollIntoView({ behaivor: "smmoth" })
    }
  }, [messages])
  return selectedUser ? (
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
      {/* Header */}
      <div className="flex items-center gap-3 py-3 mx-4 border-b border-stone-500">
        <img src={selectedUser.profilePic || assets.avatar_icon} alt="" className='w-8 rounded-full' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>
          {selectedUser.fullName}
          {onlineUsers.includes(selectedUser._id) && <span className='w-2 h-2 rounded-full bg-green-500'></span>}
        </p>
        <img onClick={() => setSelectedUser(null)} src={assets.arrow_icon} alt="" className='md:hidden max-w-7' />
        <img src={assets.help_icon} alt="" className='md:hidden max-w-5' />

      </div>

      {/* chatarea */}
      <div className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-end gap-2 mb-4 ${msg.senderId === authUser._id
              ? 'justify-end'
              : 'justify-start'
              }`}
          >
            <div className="max-w-[70%]">
              {/* Sender Image + Time */}
              <div className="flex items-center gap-2 mb-1">
                <img
                  src={
                    msg.senderId === authUser._id
                      ? authUser?.profilePic || assets.avatar_icon
                      : selectedUser?.profilePic || assets.avatar_icon
                  }
                  alt="avatar"
                  className="w-6 h-6 rounded-full"
                />

                <p className="text-xs text-gray-400">{formatMessageTime(msg.createdAt)}</p>
              </div>

              {/* Message Bubble */}
              {msg.image ? (
                <img
                  src={msg.image}
                  alt=""
                  className="rounded-xl border border-gray-600"
                />
              ) : (
                <div
                  className={`text-sm px-3 py-2 rounded-2xl ${msg.senderId === authUser._id
                    ? 'bg-purple-600 text-white rounded-br-none'
                    : 'bg-gray-700 text-white rounded-bl-none'
                    }`}
                >
                  {msg.text}
                </div>
              )}
            </div>
          </div>
        ))}


        <div className="" ref={scrollEnd}></div>
      </div>

      {/* botttom area */}

      <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
        <div className='flex-1 flex items-center bg-gray-100/12 px-3 rounded-full'>
          <input

            onChange={(e) => setInput(e.target.value)} value={input}
            onKeyDown={(e) => e.key === "Enter" ? handleSendMessage(e) : null}
            type="text"
            placeholder="Send a message"
            className='flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400'
          />
          <input
            onChange={handleSendImage}
            type="file"
            id='image'
            accept='image/png, image/jpeg'
            hidden
          />
          <label htmlFor="image">
            <img
              src={assets.gallery_icon}
              alt=""
              className="w-5 mr-2 cursor-pointer"
            />
          </label>

          {/* ✅ Emoji icon and picker */}
          <div className="relative">
            <Paperclip width={20} height={20} onClick={() => setShowEmojiPicker(prev => !prev)} />

            {showEmojiPicker && (
              <div className="absolute bottom-12 right-0 z-50">
                <EmojiPicker onEmojiClick={handleEmojiClick} theme="dark" />
              </div>
            )}
          </div>
        </div>
        <img
          onClick={handleSendMessage}
          src={assets.send_button}
          alt=""
          className="w-7 cursor-pointer"
        />
      </div>


    </div>

  ) : (
    <div className="flex justify-center items-center gap-4">
      <Album width={60} height={60} stroke="#F4F5DB" fill="#343434" />

      <p className='text-lg font-medium text-white'>Chat Anytime , Anywhere</p>
    </div>
  )
}

export default ChatContainer