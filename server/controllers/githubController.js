const axios = require("axios");

const pool = require("../config/db");


// ================= CONNECT GITHUB =================

const connectGitHub = async (req, res) => {

  try {

    const { github_username } = req.body;

    if (!github_username) {
      return res.status(400).json({
        message: "GitHub username required",
      });
    }

    // Fetch GitHub profile
    const githubResponse = await axios.get(
      `https://api.github.com/users/${github_username}`
    );

    const githubUser = githubResponse.data;

    const userId = req.user.id;

    // Save in DB
    const savedAccount = await pool.query(
      `INSERT INTO github_accounts
      (
        user_id,
        github_username,
        profile_url,
        avatar_url
      )
      VALUES($1, $2, $3, $4)
      RETURNING *`,
      [
        userId,
        githubUser.login,
        githubUser.html_url,
        githubUser.avatar_url
      ]
    );

    res.status(201).json({
      message: "GitHub account connected",
      github: savedAccount.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "GitHub user not found",
    });
  }
};


// ================= GET GITHUB PROFILE =================

const getGitHubProfile = async (req, res) => {

  try {

    const { username } = req.params;

    // GitHub profile
    const profileResponse = await axios.get(
      `https://api.github.com/users/${username}`
    );

    // GitHub repos
    const reposResponse = await axios.get(
      `https://api.github.com/users/${username}/repos`
    );

    res.status(200).json({
      profile: profileResponse.data,
      repositories: reposResponse.data,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "GitHub profile fetch failed",
    });
  }
};


module.exports = {
  connectGitHub,
  getGitHubProfile,
};