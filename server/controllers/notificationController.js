const pool = require("../config/db");


// ================= GET USER NOTIFICATIONS =================

const getNotifications = async (req, res) => {

  try {

    const userId = req.user.id;

    const notifications = await pool.query(
      `SELECT *
       FROM notifications
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    res.status(200).json({
      notifications: notifications.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= MARK AS READ =================

const markAsRead = async (req, res) => {

  try {

    const { id } = req.params;

    const updatedNotification = await pool.query(
      `UPDATE notifications
       SET is_read = TRUE
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    res.status(200).json({
      message: "Notification marked as read",
      notification: updatedNotification.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  getNotifications,
  markAsRead,
};