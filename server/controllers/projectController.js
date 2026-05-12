const pool = require("../config/db");


// ================= CREATE PROJECT =================

const createProject = async (req, res) => {

  try {

    const { team_id, name, description } = req.body;

    if (!team_id || !name) {
      return res.status(400).json({
        message: "Team ID and project name required",
      });
    }

    const userId = req.user.id;

    const newProject = await pool.query(
      `INSERT INTO projects
      (team_id, name, description, created_by)
      VALUES($1, $2, $3, $4)
      RETURNING *`,
      [team_id, name, description, userId]
    );

    res.status(201).json({
      message: "Project created successfully",
      project: newProject.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET PROJECTS =================

const getProjects = async (req, res) => {

  try {

    const projects = await pool.query(`
      SELECT
        projects.*,
        teams.name AS team_name
      FROM projects
      JOIN teams
      ON projects.team_id = teams.id
      ORDER BY projects.created_at DESC
    `);

    res.status(200).json({
      projects: projects.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  createProject,
  getProjects,
};