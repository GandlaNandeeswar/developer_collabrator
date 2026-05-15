import {
  useEffect,
  useState,
} from "react";

import io from "socket.io-client";


// SOCKET CONNECTION
const socket = io(
  "http://localhost:5000"
);


function Chat() {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [typing, setTyping] = useState("");

  const [onlineUsers, setOnlineUsers] = useState([]);


  // Demo user/team
  const userId = 1;

  const teamId = 1;


  // ================= SOCKET EVENTS =================

  useEffect(() => {

    // USER ONLINE
    socket.emit("user_online", userId);

    // JOIN TEAM ROOM
    socket.emit("join_team", teamId);


    // RECEIVE MESSAGE
    socket.on(
      "receive_message",
      (data) => {

        setMessages((prev) => [
          ...prev,
          data,
        ]);
      }
    );


    // ONLINE USERS
    socket.on(
      "online_users",
      (users) => {

        setOnlineUsers(users);
      }
    );


    // TYPING
    socket.on(
      "user_typing",
      (data) => {

        setTyping(
          `User ${data.userId} is typing...`
        );

        setTimeout(() => {
          setTyping("");
        }, 2000);
      }
    );


    return () => {

      socket.off("receive_message");

      socket.off("online_users");

      socket.off("user_typing");
    };

  }, []);


  // ================= SEND MESSAGE =================

  const sendMessage = () => {

    if (!message.trim()) return;

    socket.emit("send_message", {
      team_id: teamId,
      sender_id: userId,
      message,
    });

    setMessage("");
  };


  // ================= TYPING EVENT =================

  const handleTyping = () => {

    socket.emit("typing", {
      team_id: teamId,
      userId,
    });
  };


  return (

    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}

      <div className="w-72 bg-gray-900 text-white p-5">

        <h2 className="text-2xl font-bold mb-6">
          Team Chat
        </h2>


        <div className="mb-6">

          <h3 className="font-semibold mb-2">
            Online Users
          </h3>

          {onlineUsers.map((user, index) => (

            <div
              key={index}
              className="bg-green-600 p-2 rounded mb-2"
            >
              User {user}
            </div>
          ))}

        </div>

      </div>


      {/* CHAT SECTION */}

      <div className="flex-1 flex flex-col">

        {/* HEADER */}

        <div className="bg-white shadow p-4">

          <h1 className="text-2xl font-bold">
            Developer Team Room
          </h1>

        </div>


        {/* MESSAGES */}

        <div className="flex-1 overflow-y-auto p-6">

          {messages.map((msg, index) => (

            <div
              key={index}
              className="mb-4"
            >

              <div className="bg-blue-500 text-white inline-block px-4 py-2 rounded-lg">

                <p>{msg.message}</p>

              </div>

            </div>
          ))}


          {/* TYPING */}

          {typing && (

            <p className="text-gray-500 italic">
              {typing}
            </p>
          )}

        </div>


        {/* INPUT */}

        <div className="bg-white p-4 flex gap-4 border-t">

          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={(e) => {

              setMessage(e.target.value);

              handleTyping();
            }}
            className="flex-1 border rounded p-3"
          />


          <button
            onClick={sendMessage}
            className="bg-blue-500 text-white px-6 py-3 rounded"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;