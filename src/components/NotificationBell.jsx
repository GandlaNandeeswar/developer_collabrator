import {
  useEffect,
  useState,
} from "react";

import io from "socket.io-client";

import API from "../services/api";


// SOCKET CONNECTION
const socket = io(
  "http://localhost:5000"
);


function NotificationBell() {

  const [notifications, setNotifications] =
    useState([]);

  const [showDropdown, setShowDropdown] =
    useState(false);


  // ================= FETCH NOTIFICATIONS =================

  useEffect(() => {

    fetchNotifications();


    // REAL-TIME NOTIFICATIONS
    socket.on(
      "new_notification",
      (data) => {

        setNotifications((prev) => [
          {
            title: data.title,
            message: data.message,
            is_read: false,
          },
          ...prev,
        ]);
      }
    );


    return () => {

      socket.off("new_notification");
    };

  }, []);


  // ================= GET NOTIFICATIONS =================

  const fetchNotifications = async () => {

    try {

      const res = await API.get(
        "/notifications"
      );

      setNotifications(
        res.data.notifications
      );

    } catch (error) {

      console.log(error);
    }
  };


  // ================= MARK AS READ =================

  const markAsRead = async (id) => {

    try {

      await API.put(
        `/notifications/${id}/read`
      );

      setNotifications((prev) =>
        prev.map((notif) =>
          notif.id === id
            ? {
                ...notif,
                is_read: true,
              }
            : notif
        )
      );

    } catch (error) {

      console.log(error);
    }
  };


  // ================= UNREAD COUNT =================

  const unreadCount =
    notifications.filter(
      (n) => !n.is_read
    ).length;


  return (

    <div className="relative">

      {/* BELL */}

      <button
        onClick={() =>
          setShowDropdown(
            !showDropdown
          )
        }
        className="relative text-2xl"
      >

        🔔


        {/* BADGE */}

        {unreadCount > 0 && (

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">

            {unreadCount}

          </span>
        )}

      </button>


      {/* DROPDOWN */}

      {showDropdown && (

        <div className="absolute right-0 mt-3 w-80 bg-white shadow-lg rounded-lg z-50">

          <div className="p-4 border-b">

            <h2 className="font-bold text-lg">
              Notifications
            </h2>

          </div>


          <div className="max-h-96 overflow-y-auto">

            {notifications.length === 0 ? (

              <p className="p-4 text-gray-500">
                No notifications
              </p>

            ) : (

              notifications.map(
                (notif, index) => (

                  <div
                    key={index}
                    onClick={() =>
                      markAsRead(
                        notif.id
                      )
                    }
                    className={`p-4 border-b cursor-pointer hover:bg-gray-100 ${
                      notif.is_read
                        ? "bg-white"
                        : "bg-blue-50"
                    }`}
                  >

                    <h3 className="font-semibold">
                      {notif.title}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {notif.message}
                    </p>

                  </div>
                )
              )
            )}

          </div>

        </div>
      )}

    </div>
  );
}

export default NotificationBell;