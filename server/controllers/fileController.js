const pool = require("../config/db");


// ================= UPLOAD FILE =================

const uploadFile = async (req, res) => {

  try {

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const userId = req.user.id;

    const savedFile = await pool.query(
      `INSERT INTO files
      (
        user_id,
        file_name,
        file_url,
        file_type
      )
      VALUES($1, $2, $3, $4)
      RETURNING *`,
      [
        userId,
        req.file.filename,
        req.file.path,
        req.file.mimetype
      ]
    );

    res.status(201).json({
      message: "File uploaded successfully",
      file: savedFile.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET USER FILES =================

const getFiles = async (req, res) => {

  try {

    const userId = req.user.id;

    const files = await pool.query(
      `SELECT *
       FROM files
       WHERE user_id = $1
       ORDER BY uploaded_at DESC`,
      [userId]
    );

    res.status(200).json({
      files: files.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  uploadFile,
  getFiles,
};