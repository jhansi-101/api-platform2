const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {

    register,

    login,

    logout,

    profile

} = require("../controllers/authController");

router.post("/register", register);

router.post("/login", login);

router.post("/logout", logout);

router.get("/profile", authMiddleware, profile);

module.exports = router;