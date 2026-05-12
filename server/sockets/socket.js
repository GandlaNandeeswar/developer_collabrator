const pool = require("../config/db");

const onlineUsers = {};

const socketHandler = (io) => {

  io.on("connection", (socket) => {

    console.log("User Connected:", socket.id);


    // ================= USER ONLINE =================

    socket.on("user_online", (userId) => {

      onlineUsers[userId] = socket.id;

      io.emit("online_users", Object.keys(onlineUsers));
    });


    // ================= JOIN TEAM ROOM =================

    socket.on("join_team", (teamId) => {

      socket.join(`team_${teamId}`);

      console.log(`User joined team_${teamId}`);
    });


    // ================= SEND MESSAGE =================

    socket.on("send_message", async (data) => {

  try {

    const {
      team_id,
      sender_id,
      message,
    } = data;

    // Save message
    const newMessage = await pool.query(
      `INSERT INTO messages
      (team_id, sender_id, message)
      VALUES($1, $2, $3)
      RETURNING *`,
      [team_id, sender_id, message]
    );

    // Emit message
    io.to(`team_${team_id}`).emit(
      "receive_message",
      newMessage.rows[0]
    );

    // Mention notification
    if (message.includes("@")) {

      io.to(`team_${team_id}`).emit(
        "new_notification",
        {
          title: "Mention Notification",
          message,
        }
      );
    }

  } catch (error) {

    console.log(error);
  }
});

    // ================= TYPING =================

    socket.on("typing", (data) => {

      socket.to(`team_${data.team_id}`).emit(
        "user_typing",
        data
      );
    });


    // ================= DISCONNECT =================

    socket.on("disconnect", () => {

      console.log("User Disconnected");

      for (let userId in onlineUsers) {

        if (onlineUsers[userId] === socket.id) {
          delete onlineUsers[userId];
        }
      }

      io.emit("online_users", Object.keys(onlineUsers));
    });

  });
};

module.exports = socketHandler;