import { Link } from "react-router-dom";
import "./chatList.css";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const ChatList = () => {
  const [showMenu, setShowMenu] = useState(null);
  const queryClient = useQueryClient();

  // Fetch chats
  const { isPending, error, data } = useQuery({
    queryKey: ["userChats"],
    queryFn: () =>
      fetch(`${import.meta.env.VITE_API_URL}/api/userchats`, {
        credentials: "include",
      }).then((res) => res.json()),
  });

  // Define mutation for deleting a chat
  const deleteChatMutation = useMutation({
    mutationFn: async (chatId) => {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/userchats/${chatId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to delete chat");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["userChats"]);
    },
  });

  const handleDeleteChat = (chatId) => {
    deleteChatMutation.mutate(chatId);
  };

  return (
    <div className="chatList">
      <span className="title">DASHBOARD</span>
      <Link to="/dashboard">Explore Smart API</Link>
      <Link to="/dashboard/cancer">Explore Cancer API</Link>
      <Link to="/dashboard/contact">More Infor</Link>
      <hr />
      <span className="title">RECENT CHATS</span>
      <div className="list">
        {isPending
          ? "Loading..."
          : error
          ? "Something went wrong!"
          : data?.map((chat) => (
              <div key={chat._id} className="chat-item">
                <Link to={`/dashboard/chats/${chat._id}`} className="chat-link">
                  {chat.title}
                </Link>
                <button
                  className="options-button"
                  onClick={() => setShowMenu(showMenu === chat._id ? null : chat._id)}
                >
                  &#x22EE;
                </button>
                {showMenu === chat._id && (
                  <div className="menu">
                   <button 
                     onClick={() => handleDeleteChat(chat._id)} 
                     style={{
                     color: 'white',
                     backgroundColor: '#5e0f34d3',
                     border: 'none',
                     padding: '8px 16px',
                     borderRadius: '4px',
                     cursor: 'pointer'
                 }}
                  >
                  Delete Chat
                 </button>

                  </div>
                )}
              </div>
            ))}
      </div>
      <hr />
      <div className="upgrade">
        <img src="/logo.png" alt="" />
        <div className="texts">
          <span>Upgrade to Cancer AI Pro</span>
          <span>Coming soon !!!</span>
        </div>
      </div>
    </div>
  );
};

export default ChatList;
