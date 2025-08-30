const express = require("express");
const { postSession, getSession, getGlobalStats } = require("./contract-controller");

const router = express.Router();

// GET
router.get("/session", getSession);
router.get("/stats", getGlobalStats);

// POST
router.post("/start-session", postSession);

module.exports = router;