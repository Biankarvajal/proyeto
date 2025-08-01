const express = require("express");
const router = express.Router();
const connection = require("../db"); 

router.post("/", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email y contraseña son requeridos." });
  }

  try {
    const [rows] = await connection.execute(
      "SELECT id FROM usuarios WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length > 0) {
      res.json({ userId: rows[0].id });
    } else {
      res.status(401).json({ message: "Credenciales inválidas." });
    }
  } catch (error) {
    console.error("Error en el login:", error);
    res.status(500).json({ message: "Error del servidor." });
  }
});

module.exports = router;
