const pool = require("../config/db");


// ================= CREATE TEAM =================

const createTeam = async (req, res) => {

  try {

    const { name, description } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        message: "Team name is required",
      });
    }

    // Logged in user
    const userId = req.user.id;

    // Create team
    const newTeam = await pool.query(
      `INSERT INTO teams
      (name, description, created_by)
      VALUES($1, $2, $3)
      RETURNING *`,
      [name, description, userId]
    );

    const teamId = newTeam.rows[0].id;

    // Add creator as admin
    await pool.query(
      `INSERT INTO team_members
      (user_id, team_id, role)
      VALUES($1, $2, $3)`,
      [userId, teamId, "admin"]
    );

    res.status(201).json({
      message: "Team created successfully",
      team: newTeam.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET ALL TEAMS =================

const getTeams = async (req, res) => {

  try {

    const teams = await pool.query(`
      SELECT 
        teams.*,
        users.name AS creator_name
      FROM teams
      JOIN users
      ON teams.created_by = users.id
      ORDER BY teams.created_at DESC
    `);

    res.status(200).json({
      teams: teams.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  createTeam,
  getTeams,
};