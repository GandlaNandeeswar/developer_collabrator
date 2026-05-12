const pool = require("../config/db");


// ================= CREATE TASK =================

const createTask = async (req, res) => {

  try {

    const {
      project_id,
      assigned_to,
      title,
      description,
      priority,
      due_date
    } = req.body;

    if (!project_id || !title) {
      return res.status(400).json({
        message: "Project ID and title required",
      });
    }

    // Create task
    const newTask = await pool.query(
      `INSERT INTO tasks
      (
        project_id,
        assigned_to,
        title,
        description,
        priority,
        due_date
      )
      VALUES($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [
        project_id,
        assigned_to,
        title,
        description,
        priority,
        due_date
      ]
    );

    // Create notification
    if (assigned_to) {

      await pool.query(
        `INSERT INTO notifications
        (user_id, title, message, type)
        VALUES($1, $2, $3, $4)`,
        [
          assigned_to,
          "Task Assigned",
          `You were assigned task: ${title}`,
          "task_assigned"
        ]
      );
    }

    res.status(201).json({
      message: "Task created successfully",
      task: newTask.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET TASKS =================

const getTasks = async (req, res) => {

  try {

    const tasks = await pool.query(`
      SELECT
        tasks.*,
        users.name AS assigned_user
      FROM tasks
      LEFT JOIN users
      ON tasks.assigned_to = users.id
      ORDER BY tasks.created_at DESC
    `);

    res.status(200).json({
      tasks: tasks.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= UPDATE TASK STATUS =================

const updateTaskStatus = async (req, res) => {

  try {

    const { id } = req.params;

    const { status } = req.body;

    const allowedStatuses = [
      "todo",
      "in_progress",
      "review",
      "completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status",
      });
    }

    const updatedTask = await pool.query(
      `UPDATE tasks
      SET status = $1
      WHERE id = $2
      RETURNING *`,
      [status, id]
    );

    res.status(200).json({
      message: "Task status updated",
      task: updatedTask.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
};